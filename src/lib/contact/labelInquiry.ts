import { z } from "zod";

/**
 * Zapytanie o etykietę na butelkę (segment etykiet na alkohol, od 11.12.2026).
 *
 * Kreator nie daje białego obrysu wzdłuż linii cięcia „Kontur” ani napisu,
 * więc takie etykiety Jakub przygotowuje do druku sam (decyzja D4 z 11.12.2026
 * w `tresci/strategia.md`): biały obrys, ułożenie na arkuszu i prosty napis
 * na grafice albo zdjęciu klienta bez dopłaty do arkusza, odpowiedź w ciągu
 * 1 dnia roboczego. Projekt od zera zostaje na `/zamow-projekt`.
 * Formularz zbiera to, czego trzeba do pierwszej odpowiedzi; zdjęcie albo
 * grafika przychodzą w odpowiedzi na maila.
 *
 * Schemat jest wspólny dla formularza i akcji serwerowej: te same pola,
 * te same limity, te same komunikaty.
 */

export const LABEL_OCCASIONS = [
  "Urodziny",
  "Prośba o świadka lub chrzestnego",
  "Wesele",
  "Prezent dla taty, dziadka, na emeryturę",
  "Domowa nalewka, wino albo piwo",
  "Inna okazja",
] as const;

export const LABEL_COUNTS = ["1", "2", "3-4", "5 i więcej"] as const;

export const LABEL_ARTWORK = [
  "Mam zdjęcie",
  "Mam gotową grafikę",
  "Nie mam - potrzebuję projektu",
] as const;

/** Adres strony, z której przyszło zapytanie: tylko ścieżka w obrębie sklepu. */
const PAGE_PATH = /^\/[a-z0-9/-]*$/;

export const labelInquirySchema = z.object({
  email: z.string().trim().email("Podaj poprawny adres e-mail").max(200),
  name: z.string().trim().max(120, "Imię może mieć najwyżej 120 znaków"),
  occasion: z.enum(LABEL_OCCASIONS, { error: "Wybierz okazję" }),
  bottle: z
    .string()
    .trim()
    .min(2, "Napisz, na jaką butelkę (np. whisky 0,7 l)")
    .max(200, "Opis butelki może mieć najwyżej 200 znaków"),
  count: z.enum(LABEL_COUNTS, { error: "Wybierz liczbę etykiet" }),
  text: z
    .string()
    .trim()
    .min(5, "Napisz, co ma być na etykiecie (co najmniej 5 znaków)")
    .max(2000, "Tekst może mieć najwyżej 2000 znaków"),
  artwork: z.enum(LABEL_ARTWORK, { error: "Zaznacz, co masz" }),
  notes: z.string().trim().max(3000, "Uwagi mogą mieć najwyżej 3000 znaków"),
  page: z.string().trim().max(200).regex(PAGE_PATH),
});

export type LabelInquiry = z.infer<typeof labelInquirySchema>;

/** Temat wiadomości w panelu i w mailu. */
export function labelInquirySubject(inquiry: LabelInquiry): string {
  return `Etykieta na butelkę: ${inquiry.occasion}`;
}

/** Treść wiadomości w panelu: pola po kolei, puste pomijamy. */
export function labelInquiryMessage(inquiry: LabelInquiry): string {
  return [
    `Okazja: ${inquiry.occasion}`,
    `Butelka: ${inquiry.bottle}`,
    `Różnych etykiet: ${inquiry.count}`,
    `Grafika: ${inquiry.artwork}`,
    "",
    "Na etykiecie:",
    inquiry.text,
    ...(inquiry.notes ? ["", "Uwagi:", inquiry.notes] : []),
  ].join("\n");
}
