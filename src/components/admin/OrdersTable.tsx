import Link from "next/link";
import { Check, ExternalLink, Minus } from "lucide-react";

import type { AdminOrder } from "@/lib/admin/queries";
import { StatusPill } from "@/components/account/StatusPill";
import { orderFinance } from "@/lib/admin/stats";
import type { ProductionCostSettings } from "@/lib/settings/productionCost";
import { ACQUISITION_LABELS } from "@/lib/attribution";
import { businessDaysPhrase } from "@/lib/orders/delayEmail";
import {
  DELIVERY_METHOD_LABELS,
  PAYMENT_METHOD_LABELS,
  formatDateTime,
  formatPln,
  normalizePaymentStatus,
  paymentStatusOf,
} from "@/lib/orders/status";

/** Odhaczenie „tak/nie" — stan wynika z danych zamówienia, więc jest tylko do odczytu. */
function CheckCell({
  checked,
  label,
  detail,
}: {
  checked: boolean;
  label: string;
  /** Opis w dymku zamiast samego „tak/nie", np. data wysyłki maila. */
  detail?: string;
}) {
  const text = detail ?? (checked ? "tak" : "nie");
  return (
    <span
      role="img"
      aria-label={`${label}: ${text}`}
      title={text}
      className={`inline-flex items-center justify-center w-5 h-5 rounded-md border ${
        checked
          ? "border-primary/60 bg-primary/10 text-primary"
          : "border-border/60 bg-muted/25 text-muted-foreground/60"
      }`}
    >
      {checked ? (
        <Check className="w-3.5 h-3.5" aria-hidden />
      ) : (
        <Minus className="w-3.5 h-3.5" aria-hidden />
      )}
    </span>
  );
}

export function OrdersTable({
  orders,
  costs,
  emptyMessage = "Brak zamówień dla wybranych filtrów.",
}: {
  orders: AdminOrder[];
  /** Historia kosztu arkusza — zysk w kolumnie liczy się po stawce z dnia zapłaty. */
  costs: ProductionCostSettings;
  emptyMessage?: string;
}) {
  if (orders.length === 0) {
    return (
      <p className="text-sm font-medium text-muted-foreground py-8 text-center">{emptyMessage}</p>
    );
  }

  return (
    <div className="overflow-x-auto -mx-5 sm:-mx-6 px-5 sm:px-6">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left">
            {["Numer", "Data", "Klient", "Kwota", "Zysk", "Płatność", "Base", "Faktura", "Mail realiz.", "Mail wysł.", "Metoda", ""].map(
              (heading) => (
                <th
                  key={heading}
                  className="pb-3 pr-4 text-[11px] font-black uppercase tracking-wider text-muted-foreground whitespace-nowrap border-b border-border/60"
                >
                  {heading}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const payment = paymentStatusOf(order.status);
            // Zysk pokazujemy dopiero po zapłacie — z nieopłaconego zamówienia
            // nie ma jeszcze czego liczyć.
            const isPaid = normalizePaymentStatus(order.status) === "PAID";
            const profit = isPaid ? orderFinance(order, costs).profit : null;
            const inBaselinker = order.baselinkerOrderId !== null;
            const hasInvoice = order.infakt?.status === "ISSUED" || Boolean(order.invoiceNumber);

            return (
              <tr key={order.id} className="border-b border-border/40 hover:bg-muted/25 transition-colors">
                <td className="py-3 pr-4 whitespace-nowrap">
                  <Link
                    href={`/admin/zamowienia/${order.id}`}
                    title={order.landingPage ? `Wejście: ${order.landingPage}` : undefined}
                    className="font-mono font-extrabold text-foreground hover:text-primary transition-colors"
                  >
                    {order.orderNumber}
                  </Link>
                  {order.billing.wantsInvoice && (
                    <span className="ml-2 text-[10px] font-black uppercase tracking-wider text-secondary">
                      FV
                    </span>
                  )}
                  {order.acquisition && (
                    <span
                      title={`Z reklamy ${ACQUISITION_LABELS[order.acquisition.channel]}${
                        order.acquisition.keyword ? ` — ${order.acquisition.keyword}` : ""
                      }${order.landingPage ? ` (${order.landingPage})` : ""}`}
                      className="ml-2 text-[10px] font-black uppercase tracking-wider text-primary"
                    >
                      ADS
                    </span>
                  )}
                  {order.delayEmailSentAt && (
                    <span
                      title={`Przeprosiny za opóźnienie wysłane ${formatDateTime(order.delayEmailSentAt)}${
                        order.delayEmailDays ? ` · wysyłka w ciągu ${businessDaysPhrase(order.delayEmailDays)}` : ""
                      }`}
                      className="ml-2 text-[10px] font-black uppercase tracking-wider text-[#8a6d00] dark:text-[#FFCD08]"
                    >
                      OPÓŹN.
                    </span>
                  )}
                  {order.excludedFromStats && (
                    <span
                      title="Wyłączone ze statystyk"
                      className="ml-2 text-[10px] font-black uppercase tracking-wider text-muted-foreground"
                    >
                      BEZ STAT.
                    </span>
                  )}
                </td>
                <td className="py-3 pr-4 whitespace-nowrap font-medium text-muted-foreground tabular-nums">
                  {formatDateTime(order.createdAt)}
                </td>
                <td className="py-3 pr-4 max-w-[220px]">
                  <span className="block font-bold text-foreground truncate">
                    {`${order.customer.firstName} ${order.customer.lastName}`.trim() || "—"}
                  </span>
                  <span className="block text-xs font-medium text-muted-foreground truncate">
                    {order.customer.email}
                  </span>
                </td>
                <td className="py-3 pr-4 whitespace-nowrap font-extrabold text-foreground tabular-nums">
                  {formatPln(order.totals.total)}
                </td>
                <td
                  className={`py-3 pr-4 whitespace-nowrap font-extrabold tabular-nums ${
                    order.excludedFromStats ? "text-muted-foreground" : "text-primary"
                  }`}
                >
                  {profit === null ? (
                    <span className="font-medium text-muted-foreground">—</span>
                  ) : (
                    formatPln(profit)
                  )}
                </td>
                <td className="py-3 pr-4">
                  <StatusPill tone={payment.tone}>{payment.label}</StatusPill>
                </td>
                <td className="py-3 pr-4">
                  <CheckCell checked={inBaselinker} label="BaseLinker" />
                </td>
                <td className="py-3 pr-4">
                  <CheckCell checked={hasInvoice} label="Faktura" />
                </td>
                <td className="py-3 pr-4">
                  <CheckCell
                    checked={Boolean(order.inProductionEmailSentAt)}
                    label="Mail „Realizujemy Twoje zamówienie”"
                    detail={
                      order.inProductionEmailSentAt
                        ? `Wysłano ${formatDateTime(order.inProductionEmailSentAt)}`
                        : "Nie wysłano"
                    }
                  />
                </td>
                <td className="py-3 pr-4">
                  <CheckCell
                    checked={Boolean(order.shippedEmailSentAt)}
                    label="Mail „Wysłane”"
                    detail={
                      order.shippedEmailSentAt
                        ? `Wysłano ${formatDateTime(order.shippedEmailSentAt)}`
                        : "Nie wysłano"
                    }
                  />
                </td>
                <td className="py-3 pr-4 whitespace-nowrap text-xs font-semibold text-muted-foreground">
                  {PAYMENT_METHOD_LABELS[order.payment.method] ?? (order.payment.method || "—")}
                  <span className="block">
                    {DELIVERY_METHOD_LABELS[order.delivery.method] ?? order.delivery.method}
                  </span>
                </td>
                <td className="py-3 whitespace-nowrap">
                  <Link
                    href={`/admin/zamowienia/${order.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                  >
                    Otwórz
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
