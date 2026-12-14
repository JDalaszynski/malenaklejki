"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { sendLabelInquiry } from "@/app/actions/contact";
import { labelInquirySchema, type LabelInquiry } from "@/lib/contact/labelInquiry";

/**
 * Formularz zapytania o etykietę na butelkę - główne CTA stron segmentu
 * etykiet na alkohol. Celowo najprostszy: e-mail i wiadomość (decyzja Jakuba
 * z 14.12.2026). Strona podaje swój adres w `page` - po nim panel pokazuje,
 * skąd przyszło zapytanie.
 */

const fieldClass = (invalid: boolean) =>
  `flex w-full rounded-xl border ${
    invalid
      ? "border-destructive ring-destructive/20"
      : "border-foreground/15 dark:border-white/10 hover:border-foreground/25"
  } bg-background px-4 text-sm font-semibold placeholder:text-muted-foreground/45 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 disabled:opacity-50 shadow-none`;

const labelClass = "text-xs font-black uppercase text-muted-foreground tracking-wider";

export function LabelInquiryForm({
  page,
  id = "zapytanie",
  title = "Zapytaj o etykietę na butelkę",
  intro = "Napisz, na jaką butelkę i okazję ma być etykieta. Grafikę, także z generatora obrazów, wyślesz w odpowiedzi na naszego maila.",
}: {
  /** Ścieżka strony, na której stoi formularz, np. `/etykiety-na-butelki`. */
  page: string;
  /** Kotwica, do której prowadzą przyciski na stronie. */
  id?: string;
  title?: string;
  intro?: string;
}) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LabelInquiry>({
    resolver: zodResolver(labelInquirySchema),
    defaultValues: { email: "", message: "", page },
  });

  const onSubmit = async (data: LabelInquiry) => {
    setSubmitError(null);
    try {
      const res = await sendLabelInquiry(data);
      if (res.success) {
        setSentTo(data.email);
        reset();
      } else {
        setSubmitError(res.error || "Nie udało się wysłać wiadomości.");
      }
    } catch (error) {
      console.error(error);
      setSubmitError("Nie udało się połączyć z serwerem. Spróbuj ponownie albo napisz na kontakt@malenaklejki.pl.");
    }
  };

  return (
    <section
      id={id}
      className="scroll-mt-24 bg-white dark:bg-[#003a3b] rounded-3xl border border-border/40 p-5 sm:p-10 shadow-sm"
    >
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">{title}</h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">{intro}</p>
        </div>

        {sentTo ? (
          <div
            role="status"
            className="flex flex-col items-center text-center gap-3 rounded-2xl border border-border/60 bg-background p-8"
          >
            <div className="w-14 h-14 bg-primary/12 text-primary rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" aria-hidden />
            </div>
            <h3 className="text-xl font-black text-foreground">Wiadomość wysłana</h3>
            <p className="text-sm font-semibold text-muted-foreground max-w-sm leading-relaxed">
              Odpiszemy na {sentTo} w ciągu 1 dnia roboczego.
            </p>
            <button
              type="button"
              onClick={() => setSentTo(null)}
              className="mt-2 inline-flex items-center justify-center rounded-xl text-xs font-bold bg-muted hover:bg-muted/80 text-foreground h-10 px-6 transition-colors cursor-pointer"
            >
              Napisz kolejną wiadomość
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <input type="hidden" {...register("page")} />

            {submitError && (
              <div
                role="alert"
                className="bg-destructive/10 border border-destructive/20 p-4 rounded-2xl flex items-start gap-2.5 text-sm font-semibold text-foreground"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0 text-destructive" aria-hidden />
                <span>{submitError}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="label-email" className={labelClass}>
                Twój e-mail
              </label>
              <input
                id="label-email"
                type="email"
                autoComplete="email"
                disabled={isSubmitting}
                aria-invalid={!!errors.email}
                {...register("email")}
                className={`${fieldClass(!!errors.email)} h-12`}
                placeholder="np. anna.nowak@gmail.com"
              />
              {errors.email && <p className="text-xs font-bold text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="label-message" className={labelClass}>
                Wiadomość
              </label>
              <textarea
                id="label-message"
                rows={6}
                disabled={isSubmitting}
                aria-invalid={!!errors.message}
                {...register("message")}
                className={`${fieldClass(!!errors.message)} py-3 resize-none`}
                placeholder="np. Mam etykietę z ChatGPT na whisky 0,7 l na 60. urodziny taty. Potrzebuję 2 sztuki."
              />
              {errors.message && <p className="text-xs font-bold text-destructive">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center rounded-2xl text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/95 active:scale-[0.98] h-12 px-6 shadow-sm transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden />
                  Wysyłanie...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" aria-hidden />
                  Wyślij wiadomość
                </>
              )}
            </button>

            <p className="text-xs text-muted-foreground font-medium leading-relaxed">
              Adres e-mail wykorzystamy tylko do odpowiedzi. Więcej w{" "}
              <Link href="/polityka-prywatnosci" className="font-bold hover:underline">
                polityce prywatności
              </Link>
              .
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
