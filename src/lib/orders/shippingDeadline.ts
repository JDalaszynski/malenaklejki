/**
 * Termin wysyłki konkretnego zamówienia — do kiedy paczka powinna wyjść.
 *
 * Sklep nie zapisuje w zamówieniu terminu z koszyka, więc liczymy go tą samą
 * funkcją co koszyk (`estimateShipping`): od zaksięgowania płatności, górna
 * granica widełek z ustawień „Termin wysyłki w koszyku”. Przerwa urlopowa
 * przesuwa termin na czas po powrocie, a mail „Przepraszamy za opóźnienie”
 * zastępuje go terminem obiecanym w mailu — liczy się ostatnia obietnica.
 *
 * Moduł jest czysty (bez Firestore), żeby dało się go sprawdzić na danych próbnych.
 */

import {
  businessDaysLabel,
  estimateShipping,
  estimateShippingAt,
  type ShippingEstimateSettings,
} from "@/lib/settings/shippingEstimate";
import { addDays, warsawToday, type VacationSettings } from "@/lib/settings/vacation";
import { isAlreadyShipped } from "./delayEmail";
import { normalizePaymentStatus } from "./status";

export type DeadlineTone = "info" | "warning" | "danger" | "neutral";

export type OrderShippingDeadline =
  /** Nieopłacone — zegar jeszcze nie ruszył. */
  | { kind: "unpaid" }
  /** Przerwa urlopowa bez daty powrotu — nie ma od czego liczyć. */
  | { kind: "vacation-open" }
  | {
      kind: "date";
      /** Ostatni dzień na wysyłkę (`YYYY-MM-DD`, czas warszawski). */
      dayKey: string;
      /** Skąd termin: widełki z koszyka, przesunięcie przez przerwę albo mail z przeprosinami. */
      basis: "estimate" | "vacation" | "delay";
      /** Moment, od którego liczymy widełki (płatność, a bez jej daty — złożenie zamówienia). */
      countedFrom: string;
      countedFromPayment: boolean;
      /** Ile dni roboczych dały widełki i czy zamówienie wpadło po godzinie granicznej. */
      estimateDays: number;
      afterCutoff: boolean;
      /** Płatność w sobotę lub niedzielę — liczona jak po godzinie granicznej. */
      countedOnWeekend: boolean;
      cutoffHour: number;
      /** Termin przed przesunięciem — tylko gdy `basis` to nie „estimate”. */
      originalDayKey: string | null;
      shipped: boolean;
      /** Czy termin już minął (nie dotyczy wysłanych). */
      overdue: boolean;
      /** Krótki opis stanu, np. „zostały 2 dni robocze”, „mija dziś”, „po terminie o 1 dzień roboczy”. */
      status: string;
      tone: DeadlineTone;
    };

/* ------------------------------------------------------------------ */
/* Dni robocze na kluczach `YYYY-MM-DD`                                */
/* ------------------------------------------------------------------ */

function weekday(dayKey: string): number {
  const [year, month, day] = dayKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

function isBusinessDay(dayKey: string): boolean {
  const day = weekday(dayKey);
  return day !== 0 && day !== 6;
}

/** Ten sam rachunek co w koszyku: n kolejnych dni roboczych po danym dniu. */
export function addBusinessDaysToKey(dayKey: string, businessDays: number): string {
  let key = dayKey;
  let added = 0;
  while (added < businessDays) {
    key = addDays(key, 1);
    if (isBusinessDay(key)) added++;
  }
  return key;
}

/** Dni robocze w przedziale (from, to] — 0, gdy `to` nie jest później niż `from`. */
export function businessDaysBetween(from: string, to: string): number {
  let count = 0;
  for (let key = addDays(from, 1); key <= to; key = addDays(key, 1)) {
    if (isBusinessDay(key)) count++;
  }
  return count;
}

const WEEKDAY_SHORT = ["niedz.", "pon.", "wt.", "śr.", "czw.", "pt.", "sob."];
/** Dopełniacz — „do piątku 12.12”. */
const WEEKDAY_GENITIVE = ["niedzieli", "poniedziałku", "wtorku", "środy", "czwartku", "piątku", "soboty"];

/** `2026-12-12` → „pt. 12.12”. */
export function formatDeadlineShort(dayKey: string): string {
  const [, month, day] = dayKey.split("-");
  return `${WEEKDAY_SHORT[weekday(dayKey)]} ${day}.${month}`;
}

/** `2026-12-12` → „do piątku 12.12.2026”. */
export function formatDeadlineLong(dayKey: string): string {
  const [year, month, day] = dayKey.split("-");
  return `do ${WEEKDAY_GENITIVE[weekday(dayKey)]} ${day}.${month}.${year}`;
}

/** „został 1 dzień roboczy” / „zostały 3 dni robocze” / „zostało 5 dni roboczych”. */
function remainingLabel(days: number): string {
  const lastDigit = days % 10;
  const lastTwo = days % 100;
  const verb =
    days === 1
      ? "został"
      : lastDigit >= 2 && lastDigit <= 4 && !(lastTwo >= 12 && lastTwo <= 14)
        ? "zostały"
        : "zostało";
  return `${verb} ${businessDaysLabel(days)}`;
}

/* ------------------------------------------------------------------ */
/* Termin zamówienia                                                   */
/* ------------------------------------------------------------------ */

export function orderShippingDeadline(
  order: {
    status: string;
    fulfillmentStatus: string;
    createdAt: string;
    paidAt: string | null;
    delayEmailSentAt: string | null;
    delayEmailDays: number | null;
  },
  settings: ShippingEstimateSettings,
  vacation: VacationSettings,
  now: Date = new Date()
): OrderShippingDeadline {
  if (normalizePaymentStatus(order.status) !== "PAID") return { kind: "unpaid" };

  // Stare zamówienia opłacone przed zapisywaniem `paidAt` — liczymy od złożenia.
  const countedFrom = order.paidAt || order.createdAt;
  const estimate = estimateShipping(settings, new Date(countedFrom));
  let dayKey = estimate.lastDayKey;
  let basis: "estimate" | "vacation" | "delay" = "estimate";
  let originalDayKey: string | null = null;

  // Przerwa urlopowa — tak jak w koszyku: jeśli widełki zahaczają o przerwę,
  // paczka czeka na powrót, a termin liczymy jak dla zamówienia z ranka
  // pierwszego dnia pracy.
  if (vacation.enabled) {
    const startDay = warsawToday(new Date(countedFrom));
    const overlaps =
      (!vacation.endsAt || startDay <= vacation.endsAt) &&
      (!vacation.startsAt || dayKey >= vacation.startsAt);
    if (overlaps) {
      if (!vacation.endsAt) return { kind: "vacation-open" };
      const [year, month, day] = addDays(vacation.endsAt, 1).split("-").map(Number);
      originalDayKey = dayKey;
      dayKey = estimateShippingAt(settings, new Date(year, month - 1, day, 0, 0)).lastDayKey;
      basis = "vacation";
    }
  }

  // Mail z przeprosinami obiecał klientowi nowy termin — on jest teraz wiążący.
  if (order.delayEmailSentAt && order.delayEmailDays) {
    originalDayKey = originalDayKey ?? dayKey;
    dayKey = addBusinessDaysToKey(warsawToday(new Date(order.delayEmailSentAt)), order.delayEmailDays);
    basis = "delay";
  }

  const estimateDays = estimate.afterCutoff ? settings.afterMax : settings.beforeMax;
  const shipped = isAlreadyShipped(order.fulfillmentStatus);
  const today = warsawToday(now);
  const common = {
    kind: "date" as const,
    dayKey,
    basis,
    countedFrom,
    countedFromPayment: Boolean(order.paidAt),
    estimateDays,
    afterCutoff: estimate.afterCutoff,
    countedOnWeekend: !isBusinessDay(warsawToday(new Date(countedFrom))),
    cutoffHour: settings.cutoffHour,
    originalDayKey,
    shipped,
  };

  if (shipped) return { ...common, overdue: false, status: "zamówienie wysłane", tone: "neutral" };

  if (dayKey > today) {
    const left = businessDaysBetween(today, dayKey);
    return { ...common, overdue: false, status: remainingLabel(left), tone: left <= 1 ? "warning" : "info" };
  }
  if (dayKey === today) return { ...common, overdue: false, status: "mija dziś", tone: "warning" };

  const late = businessDaysBetween(dayKey, today);
  return {
    ...common,
    overdue: true,
    // W weekend po piątkowym terminie nie ma jeszcze ani jednego dnia roboczego spóźnienia.
    status: late > 0 ? `po terminie o ${businessDaysLabel(late)}` : "termin minął",
    tone: "danger",
  };
}
