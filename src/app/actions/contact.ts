"use server";

import { z } from "zod";
import { headers } from "next/headers";

import { markFormMessageMail, recordFormMessage } from "@/lib/admin/messages";
import {
  labelInquiryMessage,
  labelInquirySchema,
  labelInquirySubject,
} from "@/lib/contact/labelInquiry";
import { checkRateLimit } from "@/lib/utils/rateLimit";
import { escapeHtml } from "@/lib/utils/sanitize";

/**
 * Walidacja po stronie serwera.
 *
 * Formularze sprawdzają te same reguły w przeglądarce, ale akcje serwerowe
 * mają własne adresy i da się je wywołać z pominięciem interfejsu. Odkąd
 * wiadomość ląduje w bazie, limity długości decydują też o tym, co wpada
 * do Firestore.
 */
const contactSchema = z.object({
  name: z.string().trim().min(3).max(120),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(5).max(200),
  message: z.string().trim().min(10).max(5000),
});

const designSchema = z.object({
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(10).max(5000),
});

const NIEPOPRAWNE_DANE = {
  success: false,
  error: "Uzupełnij poprawnie wszystkie pola formularza.",
} as const;

/** Treść błędu do adnotacji w panelu — bez zaśmiecania jej całym stosem. */
function opisBledu(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

/**
 * Odbiorcy wiadomości z formularzy.
 *
 * Poza skrzynką sklepu leci kopia na adres zapasowy, bo `kontakt@malenaklejki.pl`
 * bywa nieosiągalny: serwer pocztowy domeny (cyberfolks) odpytuje listę
 * hostkarma.junkemailfilter.com i odrzuca pocztę ze współdzielonych adresów IP
 * Brevo błędem `550 Email blocked`. 22.09.2026 blokada zabrała komplet
 * powiadomień z całego przedpołudnia. Treść wiadomości jest od tamtej pory
 * zapisywana w bazie i widoczna w panelu, ale kopia na drugą skrzynkę wciąż
 * ma sens — daje powiadomienie wtedy, gdy nikt nie patrzy w panel.
 *
 * Adres nadawcy celowo zostaje przy domenie sklepu — to od niego zależy
 * zgodność SPF/DKIM, więc zmieniamy wyłącznie listę odbiorców.
 */
function odbiorcyFormularza(adminEmail: string) {
  const zapasowy = process.env.CONTACT_BACKUP_EMAIL || "jakub.dalaszynski@gmail.com";
  const odbiorcy = [{ email: adminEmail, name: "Kontakt MałeNaklejki" }];
  if (zapasowy && zapasowy.toLowerCase() !== adminEmail.toLowerCase()) {
    odbiorcy.push({ email: zapasowy, name: "Kontakt MałeNaklejki (kopia)" });
  }
  return odbiorcy;
}

export async function sendContactMessage(raw: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || "unknown";

  // Rate limiting (max 5 requests per hour)
  if (!checkRateLimit(`contact-${ip}`, 5, 3600000)) {
    return { success: false, error: "Wysłano zbyt wiele wiadomości. Spróbuj ponownie później." };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return NIEPOPRAWNE_DANE;
  const formData = parsed.data;

  // Zapis idzie przed wysyłką celowo: mail bywa odbijany, a wtedy panel jest
  // jedynym śladem po wiadomości (patrz `lib/admin/messages`).
  const messageId = await recordFormMessage({
    kind: "contact",
    name: formData.name,
    email: formData.email,
    subject: formData.subject,
    message: formData.message,
  });

  if (!process.env.BREVO_API_KEY) {
    console.error("BREVO_API_KEY is missing");
    await markFormMessageMail(messageId, { ok: false, error: "Brak BREVO_API_KEY" });
    return { success: false, error: "Serwer pocztowy nie jest skonfigurowany. Spróbuj skontaktować się bezpośrednio przez e-mail." };
  }

  try {
    const adminEmail = process.env.ADMIN_EMAIL || "kontakt@malenaklejki.pl";
    const year = new Date().getFullYear();

    const safeName = escapeHtml(formData.name);
    const safeEmail = escapeHtml(formData.email);
    const safeSubject = escapeHtml(formData.subject);
    const safeMessage = escapeHtml(formData.message);

    const htmlContent = `
<!DOCTYPE html>
<html lang="pl">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background-color:#f0fdf9;font-family:'Inter',system-ui,-apple-system,sans-serif;">
  <div style="max-width:620px;margin:0 auto;padding:32px 16px;">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 100%);border-radius:24px 24px 0 0;padding:28px 32px;text-align:center;">
      <div style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:3px;color:#a9e4d7;margin-bottom:8px;">
        MałeNaklejki · Formularz Kontaktowy
      </div>
      <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:900;">
        ✉️ Nowa wiadomość
      </h1>
    </div>

    <!-- Body -->
    <div style="background:#ffffff;padding:32px;border:1px solid #e2e8f0;border-top:none;">

      <!-- Sender badge -->
      <div style="background:linear-gradient(135deg,#f0fdf9,#ecfdf5);border:1.5px solid #a9e4d7;border-radius:16px;padding:18px 24px;margin-bottom:28px;">
        <p style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:2px;color:#64748b;margin:0 0 4px;">Od</p>
        <p style="font-size:20px;font-weight:900;color:#0f172a;margin:0;">${safeName}</p>
        <a href="mailto:${safeEmail}" style="font-size:14px;color:#a9e4d7;font-weight:700;text-decoration:none;">${safeEmail}</a>
      </div>

      <!-- Subject -->
      <h2 style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;margin-bottom:8px;margin-top:0;">Temat</h2>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px 20px;margin-bottom:24px;">
        <p style="font-size:15px;font-weight:700;color:#0f172a;margin:0;">${safeSubject}</p>
      </div>

      <!-- Message -->
      <h2 style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;margin-bottom:8px;">Treść wiadomości</h2>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px 24px;margin-bottom:28px;">
        <p style="font-size:14px;color:#334155;line-height:1.75;margin:0;white-space:pre-wrap;">${safeMessage}</p>
      </div>

      <!-- CTA -->
      <div style="text-align:center;">
        <a href="mailto:${safeEmail}?subject=Re: ${encodeURIComponent(formData.subject)}"
           style="display:inline-block;background:linear-gradient(135deg,#a9e4d7 0%,#6ee7b7 100%);color:#0f172a;font-weight:800;font-size:14px;padding:14px 36px;border-radius:14px;text-decoration:none;letter-spacing:0.2px;">
          Odpowiedz na wiadomość
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 24px 24px;padding:16px 32px;text-align:center;">
      <p style="font-size:12px;color:#94a3b8;margin:0;">
        MałeNaklejki · System powiadomień · ${year}
      </p>
    </div>
  </div>
</body>
</html>`;

    const payload = {
      sender: { name: "MałeNaklejki - Formularz Kontaktowy", email: adminEmail },
      to: odbiorcyFormularza(adminEmail),
      replyTo: { email: formData.email, name: formData.name },
      subject: `[Kontakt] ${formData.subject} — od ${formData.name}`,
      htmlContent,
    };

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Brevo API error details:", errorText);
      throw new Error(`Brevo API error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    await markFormMessageMail(messageId, { ok: true });
    return { success: true };
  } catch (error) {
    console.error("sendContactMessage error:", error);
    await markFormMessageMail(messageId, { ok: false, error: opisBledu(error) });
    return { success: false, error: "Nie udało się przesłać wiadomości. Spróbuj ponownie później." };
  }
}

export async function sendDesignInquiry(raw: {
  email: string;
  message: string;
}) {
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || "unknown";

  // Rate limiting (max 5 requests per hour)
  if (!checkRateLimit(`design-${ip}`, 5, 3600000)) {
    return { success: false, error: "Wysłano zbyt wiele zapytań. Spróbuj ponownie później." };
  }

  const parsed = designSchema.safeParse(raw);
  if (!parsed.success) return NIEPOPRAWNE_DANE;
  const formData = parsed.data;

  const messageId = await recordFormMessage({
    kind: "design",
    email: formData.email,
    subject: "Zapytanie o projekt naklejki",
    message: formData.message,
  });

  if (!process.env.BREVO_API_KEY) {
    console.error("BREVO_API_KEY is missing");
    await markFormMessageMail(messageId, { ok: false, error: "Brak BREVO_API_KEY" });
    return { success: false, error: "Serwer pocztowy nie jest skonfigurowany. Spróbuj skontaktować się bezpośrednio przez e-mail." };
  }

  try {
    const adminEmail = process.env.ADMIN_EMAIL || "kontakt@malenaklejki.pl";
    const year = new Date().getFullYear();

    const safeEmail = escapeHtml(formData.email);
    const safeMessage = escapeHtml(formData.message);

    const htmlContent = `
<!DOCTYPE html>
<html lang="pl">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background-color:#f0fdf9;font-family:'Inter',system-ui,-apple-system,sans-serif;">
  <div style="max-width:620px;margin:0 auto;padding:32px 16px;">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#02af7a 0%,#004749 100%);border-radius:24px 24px 0 0;padding:28px 32px;text-align:center;">
      <div style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:3px;color:#a9e4d7;margin-bottom:8px;">
        MałeNaklejki · Zapytanie o Projekt
      </div>
      <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:900;">
        🎨 Nowe zapytanie o projekt naklejki
      </h1>
    </div>

    <!-- Body -->
    <div style="background:#ffffff;padding:32px;border:1px solid #e2e8f0;border-top:none;">

      <!-- Sender badge -->
      <div style="background:linear-gradient(135deg,#f0fdf9,#ecfdf5);border:1.5px solid #a9e4d7;border-radius:16px;padding:18px 24px;margin-bottom:28px;">
        <p style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:2px;color:#64748b;margin:0 0 4px;">Klient</p>
        <a href="mailto:${safeEmail}" style="font-size:18px;color:#004749;font-weight:800;text-decoration:none;">${safeEmail}</a>
      </div>

      <!-- Message -->
      <h2 style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#94a3b8;margin-bottom:8px;">Opis pomysłu na naklejkę</h2>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px 24px;margin-bottom:28px;">
        <p style="font-size:14px;color:#334155;line-height:1.75;margin:0;white-space:pre-wrap;">${safeMessage}</p>
      </div>

      <!-- CTA -->
      <div style="text-align:center;">
        <a href="mailto:${safeEmail}?subject=Re: Zapytanie o projekt naklejki"
           style="display:inline-block;background:linear-gradient(135deg,#02af7a 0%,#40be88 100%);color:#ffffff;font-weight:800;font-size:14px;padding:14px 36px;border-radius:14px;text-decoration:none;letter-spacing:0.2px;">
          Odpowiedz na zapytanie
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 24px 24px;padding:16px 32px;text-align:center;">
      <p style="font-size:12px;color:#94a3b8;margin:0;">
        MałeNaklejki · System powiadomień · ${year}
      </p>
    </div>
  </div>
</body>
</html>`;

    const payload = {
      sender: { name: "MałeNaklejki - Zamówienie Projektu", email: adminEmail },
      to: odbiorcyFormularza(adminEmail),
      replyTo: { email: formData.email, name: formData.email },
      subject: `[Projekt Naklejki] Nowe zapytanie od ${formData.email}`,
      htmlContent,
    };

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Brevo API error details:", errorText);
      throw new Error(`Brevo API error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    await markFormMessageMail(messageId, { ok: true });
    return { success: true };
  } catch (error) {
    console.error("sendDesignInquiry error:", error);
    await markFormMessageMail(messageId, { ok: false, error: opisBledu(error) });
    return { success: false, error: "Nie udało się przesłać zapytania. Spróbuj ponownie później." };
  }
}

/**
 * Zapytanie o etykietę na butelkę (strony segmentu etykiet na alkohol).
 *
 * Kreator nie robi białego obrysu po konturze, więc takie etykiety Jakub
 * przygotowuje do druku sam, bez dopłaty (D4 w `tresci/strategia.md`).
 * Zapis i mail jak w pozostałych formularzach: najpierw baza, potem Brevo.
 */
export async function sendLabelInquiry(raw: unknown) {
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || "unknown";

  if (!checkRateLimit(`label-${ip}`, 5, 3600000)) {
    return { success: false, error: "Wysłano zbyt wiele zapytań. Spróbuj ponownie później." };
  }

  const parsed = labelInquirySchema.safeParse(raw);
  if (!parsed.success) return NIEPOPRAWNE_DANE;
  const inquiry = parsed.data;

  const subject = labelInquirySubject(inquiry);
  const message = labelInquiryMessage(inquiry);

  const messageId = await recordFormMessage({
    kind: "label",
    name: inquiry.name,
    email: inquiry.email,
    subject,
    message: `${message}\n\nStrona: ${inquiry.page}`,
  });

  if (!process.env.BREVO_API_KEY) {
    console.error("BREVO_API_KEY is missing");
    await markFormMessageMail(messageId, { ok: false, error: "Brak BREVO_API_KEY" });
    return { success: false, error: "Serwer pocztowy nie jest skonfigurowany. Napisz do nas bezpośrednio na kontakt@malenaklejki.pl." };
  }

  try {
    const adminEmail = process.env.ADMIN_EMAIL || "kontakt@malenaklejki.pl";
    const safeEmail = escapeHtml(inquiry.email);
    const safeName = escapeHtml(inquiry.name || inquiry.email);
    const safeMessage = escapeHtml(message);
    const safePage = escapeHtml(inquiry.page);

    const htmlContent = `
<!DOCTYPE html>
<html lang="pl">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background-color:#f0fdf9;font-family:'Inter',system-ui,-apple-system,sans-serif;">
  <div style="max-width:620px;margin:0 auto;padding:32px 16px;">
    <div style="background:linear-gradient(135deg,#02af7a 0%,#004749 100%);border-radius:24px 24px 0 0;padding:28px 32px;text-align:center;">
      <div style="font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:3px;color:#a9e4d7;margin-bottom:8px;">
        MałeNaklejki · Etykieta na butelkę
      </div>
      <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:900;">${escapeHtml(subject)}</h1>
    </div>
    <div style="background:#ffffff;padding:32px;border:1px solid #e2e8f0;border-top:none;">
      <div style="background:linear-gradient(135deg,#f0fdf9,#ecfdf5);border:1.5px solid #a9e4d7;border-radius:16px;padding:18px 24px;margin-bottom:28px;">
        <p style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:2px;color:#64748b;margin:0 0 4px;">Klient</p>
        <p style="font-size:18px;font-weight:900;color:#0f172a;margin:0;">${safeName}</p>
        <a href="mailto:${safeEmail}" style="font-size:14px;color:#004749;font-weight:700;text-decoration:none;">${safeEmail}</a>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:20px 24px;margin-bottom:16px;">
        <p style="font-size:14px;color:#334155;line-height:1.75;margin:0;white-space:pre-wrap;">${safeMessage}</p>
      </div>
      <p style="font-size:12px;color:#94a3b8;margin:0 0 28px;">Wysłane ze strony ${safePage}. Zdjęcie albo grafikę klient dośle w odpowiedzi na maila.</p>
      <div style="text-align:center;">
        <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: ${subject}`)}"
           style="display:inline-block;background:linear-gradient(135deg,#02af7a 0%,#40be88 100%);color:#ffffff;font-weight:800;font-size:14px;padding:14px 36px;border-radius:14px;text-decoration:none;">
          Odpowiedz na zapytanie
        </a>
      </div>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 24px 24px;padding:16px 32px;text-align:center;">
      <p style="font-size:12px;color:#94a3b8;margin:0;">MałeNaklejki · System powiadomień · ${new Date().getFullYear()}</p>
    </div>
  </div>
</body>
</html>`;

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "MałeNaklejki - Etykieta na butelkę", email: adminEmail },
        to: odbiorcyFormularza(adminEmail),
        replyTo: { email: inquiry.email, name: inquiry.name || inquiry.email },
        subject: `[Etykieta] ${inquiry.occasion} - od ${inquiry.name || inquiry.email}`,
        htmlContent,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Brevo API error details:", errorText);
      throw new Error(`Brevo API error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    await markFormMessageMail(messageId, { ok: true });
    return { success: true };
  } catch (error) {
    console.error("sendLabelInquiry error:", error);
    await markFormMessageMail(messageId, { ok: false, error: opisBledu(error) });
    return { success: false, error: "Nie udało się przesłać zapytania. Spróbuj ponownie później albo napisz na kontakt@malenaklejki.pl." };
  }
}
