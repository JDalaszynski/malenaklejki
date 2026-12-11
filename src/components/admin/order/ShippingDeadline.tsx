import { CalendarClock } from "lucide-react";

import { StatusPill } from "@/components/account/StatusPill";
import {
  formatDeadlineLong,
  formatDeadlineShort,
  type OrderShippingDeadline,
} from "@/lib/orders/shippingDeadline";
import { formatDateTime } from "@/lib/orders/status";
import { businessDaysLabel } from "@/lib/settings/shippingEstimate";

/** Znacznik w nagłówku zamówienia — tylko dopóki paczka nie wyszła. */
export function ShippingDeadlinePill({ deadline }: { deadline: OrderShippingDeadline }) {
  if (deadline.kind !== "date" || deadline.shipped) return null;
  return (
    <StatusPill tone={deadline.tone} className="tabular-nums">
      Wysyłka do {formatDeadlineShort(deadline.dayKey)}
      {deadline.overdue && " · po terminie"}
    </StatusPill>
  );
}

const BOX_TONES = {
  danger: "border-destructive/40 bg-destructive/5",
  warning: "border-[#FFCD08]/50 bg-[#FFCD08]/10",
  info: "border-border/60 bg-muted/15",
  neutral: "border-border/60 bg-muted/15",
} as const;

/**
 * Termin wysyłki w karcie Realizacja — data, ile zostało i skąd się wziął,
 * żeby było wiadomo, czy to widełki z koszyka, czy termin z maila do klienta.
 */
export function ShippingDeadlineBox({
  deadline,
  delayEmailSentAt,
  delayEmailDays,
}: {
  deadline: OrderShippingDeadline;
  delayEmailSentAt: string | null;
  delayEmailDays: number | null;
}) {
  if (deadline.kind !== "date") {
    return (
      <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 ${BOX_TONES.neutral}`}>
        <CalendarClock className="w-5 h-5 shrink-0 mt-0.5 text-muted-foreground" aria-hidden />
        <div className="min-w-0">
          <p className="text-[11px] font-black uppercase tracking-wider text-muted-foreground">
            Termin wysyłki
          </p>
          <p className="text-sm font-bold text-foreground mt-0.5">
            {deadline.kind === "unpaid"
              ? "Liczy się od zaksięgowania płatności."
              : "Przerwa urlopowa bez daty powrotu — termin ruszy po powrocie."}
          </p>
        </div>
      </div>
    );
  }

  const from = deadline.countedFromPayment ? "płatności" : "złożenia zamówienia";
  const cutoffNote = deadline.countedOnWeekend
    ? "w weekend"
    : `${deadline.afterCutoff ? "po" : "przed"} ${deadline.cutoffHour}:00`;
  const explanation =
    deadline.basis === "delay" && deadline.originalDayKey
      ? `Termin z maila „Przepraszamy za opóźnienie” (${formatDateTime(delayEmailSentAt)}${
          delayEmailDays ? `, ${businessDaysLabel(delayEmailDays)}` : ""
        }). Pierwotnie ${formatDeadlineShort(deadline.originalDayKey)}.`
      : deadline.basis === "vacation" && deadline.originalDayKey
        ? `Przesunięty przez przerwę urlopową (pierwotnie ${formatDeadlineShort(
            deadline.originalDayKey
          )}) — liczony od pierwszego dnia pracy po przerwie.`
        : `Od ${from} ${formatDateTime(deadline.countedFrom)} (${cutoffNote}): ${businessDaysLabel(
            deadline.estimateDays
          )}, jak w koszyku.`;

  return (
    <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 ${BOX_TONES[deadline.tone]}`}>
      <CalendarClock
        className={`w-5 h-5 shrink-0 mt-0.5 ${
          deadline.tone === "danger" ? "text-destructive" : "text-muted-foreground"
        }`}
        aria-hidden
      />
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="text-[11px] font-black uppercase tracking-wider text-muted-foreground">
            Termin wysyłki
          </p>
          <StatusPill tone={deadline.tone}>{deadline.status}</StatusPill>
        </div>
        <p className="text-base font-extrabold text-foreground tabular-nums">
          {formatDeadlineLong(deadline.dayKey)}
        </p>
        <p className="text-xs font-medium text-muted-foreground mt-0.5">{explanation}</p>
      </div>
    </div>
  );
}
