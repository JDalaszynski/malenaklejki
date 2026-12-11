"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { sendLabelInquiry } from "@/app/actions/contact";
import {
  LABEL_ARTWORK,
  LABEL_COUNTS,
  LABEL_OCCASIONS,
  labelInquirySchema,
} from "@/lib/contact/labelInquiry";

/**
 * Formularz zapytania o etykietę na butelkę - główne CTA stron segmentu
 * etykiet na alkohol (`/etykiety-na-butelki`, `/etykieta-na-whisky`).
 *
 * Kreator nie robi białego obrysu po konturze, więc tu klient opisuje
 * etykietę, a plik do druku przygotowujemy sami (D4, D5 w `tresci/strategia.md`).
 * Strona osadza formularz z własnym adresem w `page` - po nim panel liczy,
 * skąd przychodzą zapytania.
 */

type FormInput = z.input<typeof labelInquirySchema>;
type FormOutput = z.output<typeof labelInquirySchema>;

const STEPS = [
  "Opisz etykietę: okazję, butelkę i tekst.",
  "Odpiszemy mailem w ciągu 1 dnia roboczego i poprosimy o zdjęcie albo grafikę.",
  "Przygotujemy plik do druku: biały obrys wzdłuż konturu, prosty napis i ułożenie na arkuszu. Bez dopłaty.",
  "Płacisz tylko za arkusz A4: 59 zł brutto. Na jednym arkuszu zmieści się kilka różnych etykiet.",
];

const fieldClass = (invalid: boolean) =>
  `flex w-full rounded-xl border ${
    invalid
      ? "border-destructive ring-destructive/20"
      : "border-foreground/15 dark:border-white/10 hover:border-foreground/25"
  } bg-background px-4 text-sm font-semibold placeholder:text-muted-foreground/45 focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 disabled:opacity-50 shadow-none`;

const labelClass = "text-xs font-black uppercase text-muted-foreground tracking-wider";

const chipClass =
  "inline-flex items-center justify-center rounded-xl border border-foreground/15 dark:border-white/10 bg-background px-3.5 h-10 text-sm font-bold text-foreground cursor-pointer transition-colors hover:border-foreground/30 peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/30 peer-disabled:opacity-50";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs font-bold text-destructive">{message}</p>;
}

export function LabelInquiryForm({
  page,
  id = "zapytanie",
  title = "Zapytaj o etykietę na butelkę",
}: {
  /** Ścieżka strony, na której stoi formularz, np. `/etykiety-na-butelki`. */
  page: string;
  /** Kotwica, do której prowadzą przyciski na stronie. */
  id?: string;
  title?: string;
}) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(labelInquirySchema),
    defaultValues: { email: "", name: "", bottle: "", text: "", notes: "", page },
  });

  const needsDesign = useWatch({ control, name: "artwork" }) === "Nie mam - potrzebuję projektu";

  const onSubmit = async (data: FormOutput) => {
    setSubmitError(null);
    try {
      const res = await sendLabelInquiry(data);
      if (res.success) {
        setSentTo(data.email);
        reset();
      } else {
        setSubmitError(res.error || "Nie udało się wysłać zapytania.");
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-5 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-foreground font-heading">{title}</h2>
          <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">
            W kreatorze nie ustawisz białego obrysu wzdłuż konturu, dlatego takie etykiety
            przygotowujemy do druku sami. Wystarczy krótki opis.
          </p>
          <ol className="space-y-3">
            {STEPS.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex-none w-7 h-7 rounded-full bg-primary/12 text-primary text-sm font-black flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="text-sm text-foreground/80 dark:text-[#a0d4c8] font-semibold leading-relaxed pt-0.5">
                  {step}
                </span>
              </li>
            ))}
          </ol>
          <p className="text-xs text-muted-foreground font-medium leading-relaxed">
            Masz już gotową etykietę prostokątną albo owalną? Wgrasz ją sam do{" "}
            <Link href="/" className="font-bold text-primary hover:underline">
              kreatora arkusza
            </Link>
            .
          </p>
        </div>

        <div className="lg:col-span-7">
          {sentTo ? (
            <div
              role="status"
              className="h-full flex flex-col items-center justify-center text-center gap-3 rounded-2xl border border-border/60 bg-background p-8"
            >
              <div className="w-14 h-14 bg-primary/12 text-primary rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden />
              </div>
              <h3 className="text-xl font-black text-foreground">Zapytanie wysłane</h3>
              <p className="text-sm font-semibold text-muted-foreground max-w-sm leading-relaxed">
                Odpiszemy na {sentTo} w ciągu 1 dnia roboczego. Zdjęcie albo grafikę wyślesz
                w odpowiedzi na naszego maila.
              </p>
              <button
                type="button"
                onClick={() => setSentTo(null)}
                className="mt-2 inline-flex items-center justify-center rounded-xl text-xs font-bold bg-muted hover:bg-muted/80 text-foreground h-10 px-6 transition-colors cursor-pointer"
              >
                Zapytaj o kolejną etykietę
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="label-occasion" className={labelClass}>
                    Okazja
                  </label>
                  <select
                    id="label-occasion"
                    disabled={isSubmitting}
                    defaultValue=""
                    aria-invalid={!!errors.occasion}
                    {...register("occasion")}
                    className={`${fieldClass(!!errors.occasion)} h-12 cursor-pointer`}
                  >
                    <option value="" disabled>
                      Wybierz
                    </option>
                    {LABEL_OCCASIONS.map((occasion) => (
                      <option key={occasion} value={occasion}>
                        {occasion}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.occasion?.message} />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="label-bottle" className={labelClass}>
                    Butelka i pojemność
                  </label>
                  <input
                    id="label-bottle"
                    disabled={isSubmitting}
                    aria-invalid={!!errors.bottle}
                    {...register("bottle")}
                    className={`${fieldClass(!!errors.bottle)} h-12`}
                    placeholder="np. whisky 0,7 l, wino 0,75 l"
                  />
                  <FieldError message={errors.bottle?.message} />
                </div>
              </div>

              <fieldset className="space-y-2">
                <legend className={`${labelClass} mb-2`}>Ile różnych etykiet</legend>
                <div className="flex flex-wrap gap-2">
                  {LABEL_COUNTS.map((count) => (
                    <label key={count}>
                      <input
                        type="radio"
                        value={count}
                        disabled={isSubmitting}
                        {...register("count")}
                        className="peer sr-only"
                      />
                      <span className={chipClass}>{count}</span>
                    </label>
                  ))}
                </div>
                <FieldError message={errors.count?.message} />
              </fieldset>

              <div className="space-y-1.5">
                <label htmlFor="label-text" className={labelClass}>
                  Co ma być na etykiecie
                </label>
                <textarea
                  id="label-text"
                  rows={4}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.text}
                  {...register("text")}
                  className={`${fieldClass(!!errors.text)} py-3 resize-none`}
                  placeholder="np. „Wszystkiego najlepszego, Tato! 60 lat”, imię, data, pytanie do świadka"
                />
                <FieldError message={errors.text?.message} />
              </div>

              <fieldset className="space-y-2">
                <legend className={`${labelClass} mb-2`}>Zdjęcie albo grafika</legend>
                <div className="flex flex-wrap gap-2">
                  {LABEL_ARTWORK.map((artwork) => (
                    <label key={artwork}>
                      <input
                        type="radio"
                        value={artwork}
                        disabled={isSubmitting}
                        {...register("artwork")}
                        className="peer sr-only"
                      />
                      <span className={chipClass}>{artwork}</span>
                    </label>
                  ))}
                </div>
                <FieldError message={errors.artwork?.message} />
                {needsDesign && (
                  <p className="text-xs font-semibold text-muted-foreground leading-relaxed">
                    Prosty napis na Twoim zdjęciu przygotujemy bez dopłaty. Projekt od zera
                    wyceniamy osobno, przez{" "}
                    <Link href="/zamow-projekt" className="font-bold text-primary hover:underline">
                      zamówienie projektu
                    </Link>
                    . Możesz też wysłać to zapytanie, odpiszemy, co da się zrobić.
                  </p>
                )}
              </fieldset>

              <div className="space-y-1.5">
                <label htmlFor="label-notes" className={labelClass}>
                  Uwagi <span className="normal-case font-semibold">(opcjonalnie)</span>
                </label>
                <textarea
                  id="label-notes"
                  rows={3}
                  disabled={isSubmitting}
                  aria-invalid={!!errors.notes}
                  {...register("notes")}
                  className={`${fieldClass(!!errors.notes)} py-3 resize-none`}
                  placeholder="np. kształt, kolory, termin, na kiedy potrzebujesz"
                />
                <FieldError message={errors.notes?.message} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <FieldError message={errors.email?.message} />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="label-name" className={labelClass}>
                    Imię <span className="normal-case font-semibold">(opcjonalnie)</span>
                  </label>
                  <input
                    id="label-name"
                    autoComplete="given-name"
                    disabled={isSubmitting}
                    aria-invalid={!!errors.name}
                    {...register("name")}
                    className={`${fieldClass(!!errors.name)} h-12`}
                  />
                  <FieldError message={errors.name?.message} />
                </div>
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
                    Wyślij zapytanie
                  </>
                )}
              </button>

              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                Adres e-mail wykorzystamy tylko do odpowiedzi na to zapytanie. Więcej w{" "}
                <Link href="/polityka-prywatnosci" className="font-bold hover:underline">
                  polityce prywatności
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
