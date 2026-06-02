"use client";

import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { trackEvent } from "@/lib/analytics";
import type { ContactFormValues } from "@/lib/schemas";
import { contactFormSchema } from "@/lib/schemas";
import { cn } from "@/lib/utils";

type GrecaptchaWindow = Window & {
  grecaptcha?: {
    execute: (
      siteKey: string,
      options: { action: string }
    ) => Promise<string>;
  };
};

/**
 * Reusable lead form used on contact, product, and service pages.
 */
export function InquiryForm({
  title = "Teklif veya keşif isteyin",
  description = "İhtiyacınızı paylaşın, ekibimiz en kısa sürede sizinle iletişime geçsin.",
  submitLabel = "Gönder",
  defaultServiceType = "genel",
  defaultMessage = "",
  productName,
  showSiteManagerFields = false,
  compact = false,
}: {
  title?: string;
  description?: string;
  submitLabel?: string;
  defaultServiceType?: ContactFormValues["hizmetTuru"];
  defaultMessage?: string;
  productName?: string;
  showSiteManagerFields?: boolean;
  compact?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [isPending, startTransition] = useTransition();

  const {
    register,
    watch,
    reset,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      adSoyad: "",
      telefon: "",
      whatsapp: true,
      eposta: "",
      sehir: "",
      hizmetTuru: defaultServiceType,
      mesaj: defaultMessage,
      kvkkOnay: false,
      urunIlgisi: productName,
      binaTipi: "",
      daireSayisi: "",
      parkYeri: "",
      recaptchaToken: "",
    },
  });

  const activeServiceType = watch("hizmetTuru");
  const shouldShowSiteFields =
    showSiteManagerFields || activeServiceType === "site-yoneticileri";

  useEffect(() => {
    reset({
      adSoyad: "",
      telefon: "",
      whatsapp: true,
      eposta: "",
      sehir: "",
      hizmetTuru: defaultServiceType,
      mesaj: defaultMessage,
      kvkkOnay: false,
      urunIlgisi: productName,
      binaTipi: "",
      daireSayisi: "",
      parkYeri: "",
      recaptchaToken: "",
    });
  }, [defaultMessage, defaultServiceType, productName, reset]);

  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

    if (!siteKey || typeof window === "undefined") {
      return;
    }

    if (document.getElementById("recaptcha-script")) {
      return;
    }

    const script = document.createElement("script");
    script.id = "recaptcha-script";
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      try {
        setStatus("idle");
        setFeedback("");

        const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
        const browserWindow = window as GrecaptchaWindow;

        if (
          siteKey &&
          typeof window !== "undefined" &&
          typeof browserWindow.grecaptcha?.execute === "function"
        ) {
          const token = await browserWindow.grecaptcha.execute(siteKey, {
            action: "contact_form",
          });
          setValue("recaptchaToken", token);
          values.recaptchaToken = token;
        }

        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });

        const payload = (await response.json()) as { message: string };

        if (!response.ok) {
          throw new Error(payload.message);
        }

        setStatus("success");
        setFeedback(payload.message);
        trackEvent("lead_form_submit_success", {
          service_type: values.hizmetTuru,
          city: values.sehir,
          product_name: productName,
        });
        reset({
          adSoyad: "",
          telefon: "",
          whatsapp: true,
          eposta: "",
          sehir: "",
          hizmetTuru: defaultServiceType,
          mesaj: defaultMessage,
          kvkkOnay: false,
          urunIlgisi: productName,
          binaTipi: "",
          daireSayisi: "",
          parkYeri: "",
          recaptchaToken: "",
        });
      } catch (error) {
        setStatus("error");
        trackEvent("lead_form_submit_error", {
          service_type: activeServiceType,
          error_message:
            error instanceof Error
              ? error.message.slice(0, 120)
              : "Beklenmeyen form hatası",
        });
        setFeedback(
          error instanceof Error
            ? error.message
            : "Form gönderilirken beklenmeyen bir hata oluştu."
        );
      }
    });
  });

  return (
    <div className={cn("panel", compact ? "p-5" : "p-6 sm:p-8")}>
      <div className="space-y-2">
        <h2 className={cn("font-semibold", compact ? "text-xl" : "text-2xl")}>
          {title}
        </h2>
        <p className="text-sm leading-7 text-slate-600">{description}</p>
      </div>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4">
        <div className={cn("grid gap-4", compact ? "grid-cols-1" : "sm:grid-cols-2")}>
          <Field label="Ad Soyad" error={errors.adSoyad?.message}>
            <input
              type="text"
              className="input-shell"
              placeholder="Adınızı ve soyadınızı girin"
              {...register("adSoyad")}
            />
          </Field>
          <Field label="Telefon" error={errors.telefon?.message}>
            <input
              type="tel"
              className="input-shell"
              placeholder="05xx xxx xx xx"
              {...register("telefon")}
            />
          </Field>
        </div>

        <div className={cn("grid gap-4", compact ? "grid-cols-1" : "sm:grid-cols-2")}>
          <Field label="E-posta" error={errors.eposta?.message}>
            <input
              type="email"
              className="input-shell"
              placeholder="ornek@firma.com"
              {...register("eposta")}
            />
          </Field>
          <Field label="Şehir / İlçe" error={errors.sehir?.message}>
            <input
              type="text"
              className="input-shell"
              placeholder="Konya / Selçuklu"
              {...register("sehir")}
            />
          </Field>
        </div>

        <Field label="Hizmet Türü" error={errors.hizmetTuru?.message}>
          <select className="input-shell" {...register("hizmetTuru")}>
            <option value="sarj-kurulum">Şarj İstasyonu Kurulumu</option>
            <option value="ges-danismanlik">GES Danışmanlık</option>
            <option value="site-yoneticileri">Site Yöneticileri İçin</option>
            <option value="scada">SCADA Yapım İşleri</option>
            <option value="og-ag-sebekesi">OG-AG Elektrik Şebekesi</option>
            <option value="yeralti-tesisleri">Yeraltı Tesisleri</option>
            <option value="enerji-nakil-hatlari">Enerji Nakil Hatları</option>
            <option value="urun-teklifi">Ürün Teklifi</option>
            <option value="genel">Genel Bilgi</option>
          </select>
        </Field>

        {productName ? (
          <Field label="İlgilendiğiniz Ürün" error={errors.urunIlgisi?.message}>
            <input
              type="text"
              className="input-shell"
              readOnly
              {...register("urunIlgisi")}
            />
          </Field>
        ) : null}

        {shouldShowSiteFields ? (
          <div className={cn("grid gap-4", compact ? "grid-cols-1" : "sm:grid-cols-3")}>
            <Field label="Bina Tipi" error={errors.binaTipi?.message}>
              <select className="input-shell" {...register("binaTipi")}>
                <option value="">Seçin</option>
                <option value="apartman">Apartman</option>
                <option value="site">Site / Rezidans</option>
                <option value="avm">AVM</option>
                <option value="is-merkezi">İş Merkezi</option>
              </select>
            </Field>
            <Field label="Daire Sayısı" error={errors.daireSayisi?.message}>
              <input
                type="text"
                className="input-shell"
                placeholder="Örn. 48"
                {...register("daireSayisi")}
              />
            </Field>
            <Field label="Mevcut Park Yeri" error={errors.parkYeri?.message}>
              <input
                type="text"
                className="input-shell"
                placeholder="Örn. 36"
                {...register("parkYeri")}
              />
            </Field>
          </div>
        ) : null}

        <Field label="Mesaj" error={errors.mesaj?.message}>
          <textarea
            className="textarea-shell"
            placeholder="Projenizi, lokasyonunuzu ve beklentinizi kısaca paylaşın"
            {...register("mesaj")}
          />
        </Field>

        <label className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <input type="checkbox" className="mt-1" {...register("whatsapp")} />
          WhatsApp üzerinden hızlı dönüş almak istiyorum.
        </label>

        <label className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <input type="checkbox" className="mt-1" {...register("kvkkOnay")} />
          KVKK kapsamında iletişim bilgilerimin teklif süreci için işlenmesini kabul
          ediyorum.
        </label>
        {errors.kvkkOnay?.message ? (
          <p className="-mt-2 text-sm text-red-600">{errors.kvkkOnay.message}</p>
        ) : null}

        <button
          type="submit"
          disabled={isPending}
          className="h-12 rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? "Gönderiliyor..." : submitLabel}
        </button>

        {feedback ? (
          <p
            className={cn(
              "text-sm",
              status === "success" ? "text-accent-600" : "text-red-600"
            )}
          >
            {feedback}
          </p>
        ) : null}
      </form>
    </div>
  );
}

/**
 * Wraps a form field with label and error message text.
 */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-secondary">
      <span>{label}</span>
      {children}
      {error ? <span className="text-xs font-medium text-red-600">{error}</span> : null}
    </label>
  );
}
