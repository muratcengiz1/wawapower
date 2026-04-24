import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Renders the final orange CTA banner on the home page.
 */
export function ContactBannerSection() {
  return (
    <section className="pb-8 pt-8 sm:pb-14">
      <div className="section-shell">
        <div className="gradient-orange overflow-hidden rounded-[2.5rem] px-6 py-10 text-white shadow-[0_28px_70px_-35px_rgba(249,115,22,0.8)] sm:px-10 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/90">
                İletişim
              </span>
              <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl">
                Projeniz için bizimle iletişime geçin
              </h2>
              <p className="max-w-2xl text-base leading-8 text-white/88">
                Ücretsiz keşif, ürün teklifi veya GES fizibilite talebiniz için
                ekibimizle aynı gün içinde bağlantıya geçin.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className={cn(
                  buttonVariants(),
                  "h-12 rounded-full bg-white px-6 text-primary hover:bg-white/90"
                )}
              >
                <Phone className="mr-2 size-4" />
                Şimdi Ara
              </a>
              <Link
                href="/iletisim"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 rounded-full border-white/30 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
                )}
              >
                Form Doldur
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
