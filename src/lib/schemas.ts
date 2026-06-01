import { z } from "zod";

/**
 * Shared schema for all contact and offer request forms.
 */
export const contactFormSchema = z
  .object({
    adSoyad: z.string().min(3, "Lütfen ad soyad bilginizi girin."),
    telefon: z
      .string()
      .min(10, "Telefon numaranızı eksiksiz girin.")
      .max(20, "Telefon numarası çok uzun görünüyor."),
    whatsapp: z.boolean(),
    eposta: z
      .string()
      .min(1, "E-posta alanı zorunludur.")
      .email("Geçerli bir e-posta adresi girin."),
    sehir: z.string().min(2, "Şehir / ilçe bilgisini girin."),
    hizmetTuru: z.enum([
      "sarj-kurulum",
      "ges-danismanlik",
      "site-yoneticileri",
      "scada",
      "og-ag-sebekesi",
      "yeralti-tesisleri",
      "enerji-nakil-hatlari",
      "urun-teklifi",
      "genel",
    ]),
    mesaj: z.string().min(10, "Mesajınız en az 10 karakter olmalıdır."),
    kvkkOnay: z.boolean().refine((value) => value, {
      message: "KVKK onayı zorunludur.",
    }),
    urunIlgisi: z.string().optional(),
    binaTipi: z.string().optional(),
    daireSayisi: z.string().optional(),
    parkYeri: z.string().optional(),
    recaptchaToken: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.hizmetTuru === "site-yoneticileri") {
      if (!values.binaTipi) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["binaTipi"],
          message: "Bina tipi seçimi zorunludur.",
        });
      }

      if (!values.daireSayisi) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["daireSayisi"],
          message: "Daire sayısını belirtin.",
        });
      }

      if (!values.parkYeri) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["parkYeri"],
          message: "Mevcut park yeri bilgisini girin.",
        });
      }
    }
  });

export type ContactFormValues = z.infer<typeof contactFormSchema>;
