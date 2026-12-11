"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Eye, Loader2, Mail, X } from "lucide-react";

import { previewCustomerDelayEmail, sendCustomerDelayEmail } from "@/app/actions/admin";
import { FormAlert } from "@/components/auth/fields";
import {
  DELAY_EMAIL_DAYS_DEFAULT,
  DELAY_EMAIL_DAYS_MAX,
  DELAY_EMAIL_DAYS_MIN,
  DELAY_EMAIL_LABEL,
  DELAY_EMAIL_NOTE_MAX,
  businessDaysPhrase,
} from "@/lib/orders/delayEmail";
import { formatDateTime } from "@/lib/orders/status";

const fieldClass =
  "w-full rounded-xl border border-slate-300 dark:border-white/20 bg-background px-3 text-sm font-semibold focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";

const DAY_OPTIONS = Array.from(
  { length: DELAY_EMAIL_DAYS_MAX - DELAY_EMAIL_DAYS_MIN + 1 },
  (_, index) => DELAY_EMAIL_DAYS_MIN + index
);

type Preview = { subject: string; html: string; to: string };

/**
 * Wiersz „Przepraszamy za opóźnienie” w mailach do klienta. W przeciwieństwie
 * do maili o statusie ten ma parametry — termin w dniach roboczych i zdanie
 * od sprzedawcy — więc rozwija się w mały formularz z podglądem przed wysyłką.
 */
export function DelayEmailControl({
  orderId,
  blocker,
  sentAt,
  sentDays,
  disabled,
  onSent,
}: {
  orderId: string;
  /** Dlaczego wysyłka jest teraz niemożliwa — albo null. */
  blocker: string | null;
  sentAt: string | null;
  sentDays: number | null;
  /** Inny mail do klienta właśnie się wysyła. */
  disabled: boolean;
  onSent: (text: string) => void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [days, setDays] = useState(sentDays ?? DELAY_EMAIL_DAYS_DEFAULT);
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPreviewing, startPreview] = useTransition();
  const [isSending, startSend] = useTransition();
  const busy = isPreviewing || isSending;

  // Podgląd po zmianie terminu albo dopisku byłby nieaktualny — lepiej go schować.
  const changeDays = (value: number) => {
    setDays(value);
    setPreview(null);
  };
  const changeNote = (value: string) => {
    setNote(value);
    setPreview(null);
  };

  const close = () => {
    setOpen(false);
    setPreview(null);
    setError(null);
  };

  const showPreview = () => {
    setError(null);
    startPreview(async () => {
      const result = await previewCustomerDelayEmail({ orderId, days, note });
      if (!result.success) {
        setError(result.error);
        return;
      }
      setPreview({ subject: result.subject, html: result.html, to: result.to });
    });
  };

  const send = () => {
    setError(null);
    startSend(async () => {
      const result = await sendCustomerDelayEmail({ orderId, days, note });
      if (!result.success) {
        setError(result.error);
        return;
      }
      close();
      setNote("");
      onSent(`Mail „${DELAY_EMAIL_LABEL}” wysłany do klienta (wysyłka w ciągu ${businessDaysPhrase(days)}).`);
      router.refresh();
    });
  };

  return (
    <li className="rounded-xl border border-border/60 bg-muted/15 px-3 py-2">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-extrabold text-foreground">
            „{DELAY_EMAIL_LABEL}”
            <span className={`ml-2 text-xs font-bold ${sentAt ? "text-primary" : "text-muted-foreground"}`}>
              {sentAt
                ? `wysłano ${formatDateTime(sentAt)}${sentDays ? ` · w ciągu ${businessDaysPhrase(sentDays)}` : ""}`
                : "jeszcze nie wysłano"}
            </span>
          </p>
          <p className="text-xs font-medium text-muted-foreground mt-0.5">
            {blocker ?? "Przeprosiny i nowy termin wysyłki w dniach roboczych."}
          </p>
        </div>
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            disabled={Boolean(blocker) || disabled}
            className="self-start sm:self-auto inline-flex items-center justify-center gap-2 rounded-lg text-xs font-bold bg-card border border-border/70 text-foreground hover:bg-muted/50 hover:text-primary h-9 px-4 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            <ChevronDown className="w-3.5 h-3.5" aria-hidden />
            {sentAt ? "Wyślij ponownie" : "Przygotuj"}
          </button>
        )}
      </div>

      {open && (
        <div className="mt-3 pt-3 border-t border-border/60 flex flex-col gap-3">
          {error && <FormAlert tone="error">{error}</FormAlert>}

          <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,220px)_1fr] gap-3">
            <div>
              <label htmlFor={`delay-days-${orderId}`} className="text-sm font-bold mb-1.5 block">
                Wyślemy w ciągu
              </label>
              <select
                id={`delay-days-${orderId}`}
                value={days}
                onChange={(event) => changeDays(Number(event.target.value))}
                className={`${fieldClass} h-10`}
              >
                {DAY_OPTIONS.map((value) => (
                  <option key={value} value={value}>
                    {businessDaysPhrase(value)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`delay-note-${orderId}`} className="text-sm font-bold mb-1.5 block">
                Zdanie od Ciebie <span className="font-medium text-muted-foreground">(opcjonalnie)</span>
              </label>
              <textarea
                id={`delay-note-${orderId}`}
                value={note}
                onChange={(event) => changeNote(event.target.value)}
                maxLength={DELAY_EMAIL_NOTE_MAX}
                rows={2}
                placeholder="np. Czekamy na dostawę folii holograficznej, która dotrze w poniedziałek."
                className={`${fieldClass} py-2 resize-y min-h-[64px]`}
              />
              <p className="text-xs font-medium text-muted-foreground mt-1 flex justify-between gap-3">
                <span>Trafi do maila pod przeprosinami, dokładnie tak, jak je wpiszesz.</span>
                <span className="tabular-nums shrink-0">
                  {note.length}/{DELAY_EMAIL_NOTE_MAX}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={showPreview}
              disabled={busy}
              className="inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold border border-slate-300 dark:border-white/20 bg-background hover:bg-slate-50 dark:hover:bg-white/5 active:scale-[0.98] h-10 px-4 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPreviewing ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden />
              ) : (
                <Eye className="w-4 h-4" aria-hidden />
              )}
              {preview ? "Odśwież podgląd" : "Podgląd maila"}
            </button>
            <button
              type="button"
              onClick={send}
              disabled={busy || Boolean(blocker)}
              className="inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/95 active:scale-[0.98] h-10 px-4 shadow-sm transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden />
              ) : (
                <Mail className="w-4 h-4" aria-hidden />
              )}
              Wyślij do klienta
            </button>
            <button
              type="button"
              onClick={close}
              disabled={isSending}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl text-sm font-bold text-muted-foreground hover:text-foreground h-10 px-3 transition-colors cursor-pointer disabled:opacity-50"
            >
              <X className="w-4 h-4" aria-hidden />
              Anuluj
            </button>
          </div>

          {preview && (
            <div className="rounded-xl border border-border/60 overflow-hidden">
              <div className="px-3 py-2 bg-muted/30 border-b border-border/60 text-xs font-semibold text-muted-foreground space-y-0.5">
                <p className="break-all">
                  Do: <span className="font-bold text-foreground">{preview.to}</span>
                </p>
                <p>
                  Temat: <span className="font-bold text-foreground">{preview.subject}</span>
                </p>
              </div>
              {/* Pusty sandbox: podgląd nie uruchamia skryptów ani nie otwiera linków z maila. */}
              <iframe
                title="Podgląd maila o opóźnieniu"
                srcDoc={preview.html}
                sandbox=""
                className="block w-full h-[560px] bg-white"
              />
            </div>
          )}
        </div>
      )}
    </li>
  );
}
