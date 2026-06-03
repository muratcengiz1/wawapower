"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, ShieldCheck, Zap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Renders the animated home page hero section.
 */
export function HeroSection() {
  return (
    <section className="gradient-hero relative -mt-16 overflow-hidden pb-20 pt-36 text-white sm:pb-24 sm:pt-40 lg:-mt-20 lg:min-h-[88vh] lg:pt-52">
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>
      <div className="section-shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-slide-up space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
              <Zap className="size-4 text-primary" />
              Türkiye&apos;nin Enerji Altyapısı Uzmanı
            </span>
            <div className="space-y-5">
              <h1 className="text-balance text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Türkiye&apos;nin Enerji Altyapısı Uzmanı
              </h1>
              <p className="max-w-2xl text-balance text-lg leading-8 text-white/74">
                Elektrikli Araç Şarj İstasyonları, Yenilenebilir Enerji Santralleri,
                SCADA Yapım İşleri, OG-AG Elektrik Şebekesi, Yeraltı Tesisleri ve
                Enerji Nakil Hatlarında projelendirme, tesis ve danışmanlık hizmeti
                sunuyoruz.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/hizmetler/sarj-istasyonu-kurulum"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "home_hero",
                    cta: "Ücretsiz Keşif İste",
                  })
                }
                className={cn(
                  buttonVariants(),
                  "h-12 rounded-full bg-primary px-6 text-white shadow-lg shadow-primary/25 hover:bg-primary-700"
                )}
              >
                Ücretsiz Keşif İste
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link
                href="/urunler/sarj-istasyonlari"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "home_hero",
                    cta: "Ürünleri İncele",
                  })
                }
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 rounded-full border-white/20 bg-white/5 px-6 text-white hover:bg-white/10 hover:text-white"
                )}
              >
                Ürünleri İncele
                <ChevronRight className="ml-2 size-4" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                "Türkiye geneli saha ve proje ekibi",
                "SCADA, OG-AG ve enerji altyapısı odaklı çözüm",
                "Projelendirme, tesis ve danışmanlık tek noktada",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/75"
                >
                  <ShieldCheck className="mb-3 size-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="absolute inset-x-[8%] top-[12%] h-24 rounded-full bg-primary/30 blur-3xl" />
            <div className="panel relative overflow-hidden border-white/10 bg-white/8 p-5 shadow-[0_40px_100px_-45px_rgba(45,101,169,0.45)]">
              <Image
                src="/images/hero-sarj.svg"
                alt="Wawa Power enerji altyapısı görseli"
                width={900}
                height={720}
                className="h-auto w-full rounded-[1.5rem]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
