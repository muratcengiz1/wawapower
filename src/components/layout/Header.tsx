"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  Zap,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  chargingNavigation,
  mainNavigation,
  serviceNavigation,
  siteConfig,
} from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Renders the sticky site header with desktop dropdowns and a mobile sheet menu.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 14);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const lightMode = pathname !== "/" || scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        lightMode
          ? "border-b border-slate-200/80 bg-white/85 shadow-[0_12px_32px_-22px_rgba(15,23,42,0.55)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="section-shell">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
              <Zap className="size-5" />
            </div>
            <div className="leading-tight">
              <span
                className={cn(
                  "block text-base font-bold sm:text-lg",
                  lightMode ? "text-secondary" : "text-white"
                )}
              >
                Wawa Power
              </span>
              <span
                className={cn(
                  "block text-[11px] uppercase tracking-[0.24em]",
                  lightMode ? "text-slate-500" : "text-white/60"
                )}
              >
                Enerji Altyapısı
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <DesktopDropdown
              label="Ürünler"
              items={chargingNavigation}
              lightMode={lightMode}
            />
            <DesktopDropdown
              label="Hizmetler"
              items={serviceNavigation}
              lightMode={lightMode}
            />
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition hover:text-primary",
                  lightMode ? "text-slate-700" : "text-white/85"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition hover:text-primary",
                lightMode ? "text-slate-600" : "text-white/75"
              )}
            >
              <Phone className="size-4" />
              {siteConfig.phoneDisplay}
            </a>
            <Link
              href="/iletisim"
              className={buttonVariants({
                className:
                  "h-11 rounded-full bg-primary px-6 text-white shadow-lg shadow-primary/25 hover:bg-primary-700",
              })}
            >
              Teklif İste
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={siteConfig.whatsappUrl}
              className="flex size-11 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/20"
              aria-label="WhatsApp ile iletişime geçin"
            >
              <MessageCircle className="size-5" />
            </a>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <button
                    type="button"
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full border transition",
                      lightMode
                        ? "border-slate-200 bg-white text-secondary"
                        : "border-white/20 bg-white/10 text-white"
                    )}
                    aria-label="Menüyü aç"
                  />
                }
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[88vw] max-w-sm border-l border-slate-200">
                <SheetHeader className="pb-0">
                  <SheetTitle>Menü</SheetTitle>
                  <SheetDescription>
                    Ürünler, hizmetler ve teklif talepleri için hızlı erişim.
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-6 px-4 pb-6">
                  <MobileGroup
                    title="Ürünler"
                    items={chargingNavigation}
                    onNavigate={() => setMobileOpen(false)}
                  />
                  <MobileGroup
                    title="Hizmetler"
                    items={serviceNavigation}
                    onNavigate={() => setMobileOpen(false)}
                  />
                  <MobileGroup
                    title="Kurumsal"
                    items={mainNavigation}
                    onNavigate={() => setMobileOpen(false)}
                  />
                  <Link
                    href="/iletisim"
                    onClick={() => setMobileOpen(false)}
                    className={buttonVariants({
                      className:
                        "h-12 rounded-full bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-700",
                    })}
                  >
                    Teklif İste
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

/**
 * Renders a hover-activated navigation dropdown for desktop screens.
 */
function DesktopDropdown({
  label,
  items,
  lightMode,
}: {
  label: string;
  items: { href: string; label: string }[];
  lightMode: boolean;
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        className={cn(
          "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition hover:text-primary",
          lightMode ? "text-slate-700" : "text-white/85"
        )}
      >
        {label}
        <ChevronDown className="size-4 transition group-hover:rotate-180" />
      </button>
      <div className="pointer-events-none absolute left-0 top-full z-20 mt-4 min-w-[260px] rounded-[1.5rem] border border-slate-200 bg-white p-3 opacity-0 shadow-[0_24px_50px_-28px_rgba(15,23,42,0.45)] transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
        <div className="grid gap-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-orange-50 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Renders grouped links inside the mobile navigation sheet.
 */
function MobileGroup({
  title,
  items,
  onNavigate,
}: {
  title: string;
  items: { href: string; label: string }[];
  onNavigate: () => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
        {title}
      </p>
      <div className="grid gap-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
