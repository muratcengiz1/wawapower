"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, ShieldCheck, Zap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Renders the animated home page hero section.
 */
export function HeroSection() {
  return (
    <section className="gradient-hero relative overflow-hidden pb-20 pt-20 text-white sm:pb-24 sm:pt-28 lg:min-h-[88vh] lg:pt-32">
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
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="space-y-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
              <Zap className="size-4 text-primary" />
              Konya&apos;nın Enerji Altyapısı Uzmanı
            </span>
            <div className="space-y-5">
              <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Konya&apos;nın Enerji Altyapısı Uzmanı
              </h1>
              <p className="max-w-2xl text-balance text-lg leading-8 text-white/74">
                EV şarj istasyonu kurulumu, GES danışmanlığı ve enerji ekipmanları
                ile konutlardan sanayi tesislerine kadar uçtan uca proje çözümleri
                sunuyoruz.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/hizmetler/sarj-istasyonu-kurulum"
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
                "Konya merkezli saha ekibi",
                "Keşif + kurulum + bakım tek noktadan",
                "EPDK süreçlerine hakim mühendislik yaklaşımı",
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute inset-x-[8%] top-[12%] h-24 rounded-full bg-primary/30 blur-3xl" />
            <div className="panel relative overflow-hidden border-white/10 bg-white/8 p-5 shadow-[0_40px_100px_-45px_rgba(15,23,42,0.8)]">
              <Image
                src="/images/hero-sarj.svg"
                alt="Wawa Power EV şarj ve enerji altyapısı görseli"
                width={900}
                height={720}
                className="h-auto w-full rounded-[1.5rem]"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
