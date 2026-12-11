import "server-only";

import { db } from "@/lib/firebase/admin";
import {
  buildOrderDelayEmailHtml,
  buildOrderInProgressEmailHtml,
  buildOrderShippedEmailHtml,
} from "@/lib/emails";
import { sendTransactionalEmail } from "@/lib/email/auth";
import { delayEmailSubject } from "@/lib/orders/delayEmail";

/**
 * Maile do klienta o postępie realizacji. Wysyła je wyłącznie sprzedawca
 * z panelu — przy zmianie statusu albo przyciskiem — nigdy automat.
 *
 * Rodzaj maila to zarazem status realizacji, przy którym mail ma sens.
 */
export type StatusEmailKind = "IN_PRODUCTION" | "SHIPPED";

/** Pole zamówienia z datą ostatniej wysyłki danego maila. */
export const STATUS_EMAIL_SENT_FIELD: Record<StatusEmailKind, string> = {
  IN_PRODUCTION: "inProductionEmailSentAt",
  SHIPPED: "shippedEmailSentAt",
};

export const STATUS_EMAIL_LABEL: Record<StatusEmailKind, string> = {
  IN_PRODUCTION: "Realizujemy Twoje zamówienie",
  SHIPPED: "Wysłane",
};

export type StatusEmailResult = { ok: true; sentAt: string } | { ok: false; error: string };

/** Szczegóły zamówienia w koncie. Gość nie ma konta, więc link prowadziłby do logowania donikąd. */
function accountOrderUrl(order: FirebaseFirestore.DocumentData, orderId: string): string | undefined {
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/+$/, "");
  return order.userId ? `${appUrl}/konto/zamowienia/${orderId}` : undefined;
}

/** Wysyłka do klienta i zapis w zamówieniu, kiedy mail wyszedł. */
async function deliverToCustomer(
  order: FirebaseFirestore.DocumentData,
  orderId: string,
  mail: { subject: string; htmlContent: string },
  sentFields: (sentAt: string) => Record<string, unknown>
): Promise<StatusEmailResult> {
  const email: string | undefined = order.customer?.email;
  if (!email) return { ok: false, error: "Zamówienie nie ma adresu e-mail klienta." };

  const adminEmail = process.env.ADMIN_EMAIL || "kontakt@malenaklejki.pl";
  const sent = await sendTransactionalEmail({
    sender: { name: "MałeNaklejki", email: adminEmail },
    to: [
      {
        email,
        name: `${order.customer?.firstName ?? ""} ${order.customer?.lastName ?? ""}`.trim() || email,
      },
    ],
    subject: mail.subject,
    htmlContent: mail.htmlContent,
  });
  if (!sent) return { ok: false, error: "Brevo nie przyjął wiadomości. Sprawdź logi." };

  const sentAt = new Date().toISOString();
  try {
    await db.collection("orders").doc(orderId).update(sentFields(sentAt));
  } catch (error) {
    // Mail już wyszedł — brak daty w panelu nie może udawać, że wysyłka padła.
    console.error(`Maile do klienta: nie zapisano daty wysyłki przy ${orderId}:`, error);
  }
  return { ok: true, sentAt };
}

export async function sendOrderStatusEmail(
  kind: StatusEmailKind,
  order: FirebaseFirestore.DocumentData,
  orderId: string
): Promise<StatusEmailResult> {
  const orderUrl = accountOrderUrl(order, orderId);

  const subject =
    kind === "IN_PRODUCTION"
      ? `Realizujemy Twoje zamówienie ${order.orderNumber} - MałeNaklejki`
      : `Wysłaliśmy Twoje zamówienie ${order.orderNumber} - MałeNaklejki`;

  const htmlContent =
    kind === "IN_PRODUCTION"
      ? buildOrderInProgressEmailHtml(order, order.orderNumber, orderUrl)
      : buildOrderShippedEmailHtml(order, order.orderNumber, {
          trackingUrl: order.trackingUrl,
          trackingNumber: order.trackingNumber,
          orderUrl,
        });

  return deliverToCustomer(order, orderId, { subject, htmlContent }, (sentAt) => ({
    [STATUS_EMAIL_SENT_FIELD[kind]]: sentAt,
  }));
}

export type DelayEmailInput = { days: number; note?: string | null };

/** Temat i treść maila o opóźnieniu — te same dla podglądu w panelu i dla wysyłki. */
export function renderOrderDelayEmail(
  order: FirebaseFirestore.DocumentData,
  orderId: string,
  delay: DelayEmailInput
): { subject: string; htmlContent: string } {
  return {
    subject: delayEmailSubject(order.orderNumber, delay.days),
    htmlContent: buildOrderDelayEmailHtml(order, order.orderNumber, {
      days: delay.days,
      note: delay.note,
      orderUrl: accountOrderUrl(order, orderId),
    }),
  };
}

/**
 * Przeprosiny za opóźnienie z nowym terminem wysyłki. Obok daty zapisujemy
 * obiecaną liczbę dni, żeby w panelu było widać, co klient usłyszał.
 */
export async function sendOrderDelayEmail(
  order: FirebaseFirestore.DocumentData,
  orderId: string,
  delay: DelayEmailInput
): Promise<StatusEmailResult> {
  return deliverToCustomer(order, orderId, renderOrderDelayEmail(order, orderId, delay), (sentAt) => ({
    delayEmailSentAt: sentAt,
    delayEmailDays: delay.days,
  }));
}
