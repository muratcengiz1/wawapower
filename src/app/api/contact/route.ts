import { NextResponse } from "next/server";
import { Resend } from "resend";

import { contactFormSchema } from "@/lib/schemas";

/**
 * Handles lead form submissions and optionally forwards them through Resend.
 */
export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactFormSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: parsed.error.issues[0]?.message ?? "Form verileri geçersiz.",
        },
        { status: 400 }
      );
    }

    const { recaptchaToken, ...values } = parsed.data;
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;

    if (recaptchaSecret && recaptchaToken) {
      const verificationResponse = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            secret: recaptchaSecret,
            response: recaptchaToken,
          }),
        }
      );

      const verification = (await verificationResponse.json()) as {
        success: boolean;
        score?: number;
      };

      if (!verification.success || (verification.score ?? 0) < 0.3) {
        return NextResponse.json(
          {
            message:
              "reCAPTCHA doğrulaması başarısız oldu. Lütfen formu yeniden deneyin.",
          },
          { status: 400 }
        );
      }
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "info@wawapower.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

    if (!resendKey) {
      return NextResponse.json({
        message:
          "Talebiniz alındı. E-posta servisi yapılandırılmadığı için demo modunda kaydedildi.",
      });
    }

    const resend = new Resend(resendKey);

    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: values.eposta,
      subject: `Yeni Talep: ${values.hizmetTuru}`,
      text: [
        `Ad Soyad: ${values.adSoyad}`,
        `Telefon: ${values.telefon}`,
        `WhatsApp: ${values.whatsapp ? "Evet" : "Hayır"}`,
        `E-posta: ${values.eposta}`,
        `Şehir / İlçe: ${values.sehir}`,
        `Hizmet Türü: ${values.hizmetTuru}`,
        `Ürün İlgisi: ${values.urunIlgisi ?? "-"}`,
        `Bina Tipi: ${values.binaTipi ?? "-"}`,
        `Daire Sayısı: ${values.daireSayisi ?? "-"}`,
        `Park Yeri: ${values.parkYeri ?? "-"}`,
        "",
        "Mesaj:",
        values.mesaj,
      ].join("\n"),
    });

    return NextResponse.json({
      message:
        "Talebiniz başarıyla iletildi. Ekibimiz en kısa sürede sizinle iletişime geçecek.",
    });
  } catch {
    return NextResponse.json(
      {
        message: "Form gönderilirken bir hata oluştu. Lütfen tekrar deneyin.",
      },
      { status: 500 }
    );
  }
}
