/**
 * Mail „Przepraszamy za opóźnienie” — reguły wspólne dla panelu i serwera.
 *
 * Termin podajemy w dniach roboczych, tak jak „produkcja 2–3 dni robocze”
 * na stronie i szacowana wysyłka w koszyku. Bez konkretnej daty: święta nie
 * są nigdzie w sklepie liczone, więc wyliczony dzień mógłby wypaść na Wigilię.
 */

export const DELAY_EMAIL_DAYS_MIN = 1;
export const DELAY_EMAIL_DAYS_MAX = 10;
export const DELAY_EMAIL_DAYS_DEFAULT = 3;
/** Dopisek sprzedawcy — jedno, dwa zdania, nie list. */
export const DELAY_EMAIL_NOTE_MAX = 400;

export const DELAY_EMAIL_LABEL = "Przepraszamy za opóźnienie";

/** Statusy, przy których paczka już wyszła i przeprosiny za opóźnienie straciły sens. */
const SHIPPED_STATUSES = new Set(["SHIPPED", "DELIVERED"]);

export function isAlreadyShipped(fulfillmentStatus: string | null | undefined): boolean {
  return SHIPPED_STATUSES.has(fulfillmentStatus ?? "NEW");
}

/** „w ciągu 1 dnia roboczego” / „w ciągu 3 dni roboczych” — dopełniacz po „w ciągu”. */
export function businessDaysPhrase(days: number): string {
  return days === 1 ? "1 dnia roboczego" : `${days} dni roboczych`;
}

export function delayEmailSubject(orderNumber: string, days: number): string {
  return `Przepraszamy za opóźnienie - zamówienie ${orderNumber} wyślemy w ciągu ${businessDaysPhrase(days)}`;
}
