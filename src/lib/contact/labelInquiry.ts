import { z } from "zod";

/**
 * Zapytanie o etykietę na butelkę (segment etykiet na alkohol, od 11.12.2026).
 *
 * Kreator nie daje białego obrysu wzdłuż linii cięcia „Kontur” ani napisu,
 * więc takie etykiety Jakub przygotowuje do druku sam (decyzja D4 z 11.12.2026
 * w `tresci/strategia.md`): biały obrys, ułożenie na arkuszu i prosty napis
 * na grafice albo zdjęciu klienta bez dopłaty do arkusza, odpowiedź w ciągu
 * 1 dnia roboczego. Projekt od zera zostaje na `/zamow-projekt`.
 *
 * Formularz jest celowo najprostszy: e-mail i wiadomość (decyzja Jakuba
 * z 14.12.2026). Grafika - często z generatora obrazów - przychodzi
 * w odpowiedzi na maila. Adres strony leci w tle, żeby panel pokazywał,
 * skąd przyszło zapytanie.
 */

/** Adres strony, z której przyszło zapytanie: tylko ścieżka w obrębie sklepu. */
const PAGE_PATH = /^\/[a-z0-9/-]*$/;

export const labelInquirySchema = z.object({
  email: z.string().trim().email("Podaj poprawny adres e-mail").max(200),
  message: z
    .string()
    .trim()
    .min(10, "Wiadomość musi mieć co najmniej 10 znaków")
    .max(5000, "Wiadomość może mieć najwyżej 5000 znaków"),
  page: z.string().trim().max(200).regex(PAGE_PATH),
});

export type LabelInquiry = z.infer<typeof labelInquirySchema>;

export const LABEL_INQUIRY_SUBJECT = "Zapytanie o etykietę na butelkę";
