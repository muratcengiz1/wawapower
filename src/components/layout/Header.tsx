"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Phone } from "lucide-react";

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
  serviceNavigationGroups,
  siteConfig,
} from "@/data/site";
import { trackEvent } from "@/lib/analytics";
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
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const solidHeader = pathname !== "/" || scrolled;

  return (
    <header
      data-scrolled={solidHeader ? "true" : "false"}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-in-out",
        solidHeader
          ? "scrolled border-b border-slate-200/70 bg-white/95 shadow-[0_12px_32px_-22px_rgba(45,101,169,0.45)] backdrop-blur-[8px]"
          : "bg-transparent"
      )}
    >
      <div className="section-shell">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label="Wawa Power ana sayfa"
          >
            <span
              className={cn(
                "relative block h-11 w-36 overflow-hidden rounded-2xl bg-white/95 shadow-lg ring-1 ring-white/70 transition-all duration-300 sm:h-12 sm:w-40 lg:h-14 lg:w-48",
                solidHeader ? "shadow-secondary/10" : "shadow-black/10"
              )}
            >
              <Image
                src={siteConfig.logoPath}
                alt="Wawa Power logo"
                fill
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 160px, 192px"
                className="object-contain px-2 py-1.5"
                priority
              />
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <DesktopDropdown
              label="Ürünler"
              items={chargingNavigation}
              solidHeader={solidHeader}
            />
            <DesktopServiceDropdown
              label="Hizmetler"
              groups={serviceNavigationGroups}
              solidHeader={solidHeader}
            />
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition hover:text-primary",
                  solidHeader ? "text-secondary" : "text-white/85"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              onClick={() => trackEvent("phone_click", { location: "header" })}
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition hover:text-primary",
                solidHeader ? "text-secondary" : "text-white/75"
              )}
            >
              <Phone className="size-4" />
              {siteConfig.phoneDisplay}
            </a>
            <Link
              href="/iletisim"
              onClick={() => trackEvent("cta_click", { location: "header", cta: "Teklif İste" })}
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
              onClick={() => trackEvent("whatsapp_click", { location: "mobile_header" })}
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
                      solidHeader
                        ? "border-slate-200 bg-white text-secondary"
                        : "border-white/20 bg-white/10 text-white"
                    )}
                    aria-label="Menüyü aç"
                  />
                }
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[88vw] max-w-sm border-l border-slate-200"
              >
                <SheetHeader className="pb-0">
                  <SheetTitle>Menü</SheetTitle>
                  <SheetDescription>
                    Ürünler, hizmetler ve teklif talepleri için hızlı erişim.
                  </SheetDescription>
                </SheetHeader>
                <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pb-6 pt-1 [&>*]:shrink-0">
                  <MobileGroup
                    title="Ürünler"
                    items={chargingNavigation}
                    onNavigate={() => setMobileOpen(false)}
                  />
                  <MobileGroup
                    title="Hizmetler"
                    items={serviceNavigation}
                    groups={serviceNavigationGroups}
                    onNavigate={() => setMobileOpen(false)}
                  />
                  <MobileGroup
                    title="Kurumsal"
                    items={mainNavigation}
                    onNavigate={() => setMobileOpen(false)}
                  />
                  <Link
                    href="/iletisim"
                    onClick={() => {
                      trackEvent("cta_click", {
                        location: "mobile_sheet",
                        cta: "Teklif İste",
                      });
                      setMobileOpen(false);
                    }}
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
 * Renders the grouped service mega menu for desktop screens.
 */
function DesktopServiceDropdown({
  label,
  groups,
  solidHeader,
}: {
  label: string;
  groups: { title: string; items: { href: string; label: string }[] }[];
  solidHeader: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    setOpen(true);
  };

  const handleClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
      closeTimerRef.current = null;
    }, 180);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
      onFocus={handleOpen}
      onBlur={handleClose}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 hover:text-primary",
          solidHeader ? "text-secondary" : "text-white/85"
        )}
      >
        {label}
        <ChevronDown
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      <div
        className={cn(
          "absolute left-1/2 top-full z-20 w-[min(760px,calc(100vw-2rem))] -translate-x-1/2 pt-3.5 transition duration-200 ease-out",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        )}
      >
        <div className="rounded-[1.5rem] border border-slate-200/80 bg-white/[0.98] p-3 shadow-[0_24px_54px_-30px_rgba(45,101,169,0.42)] backdrop-blur-[8px]">
          <div className="grid gap-3 lg:grid-cols-3">
            {groups.map((group, index) => (
              <div
                key={group.title}
                className={cn(
                  "rounded-[1.1rem] p-3",
                  index > 0 && "border-t border-slate-200/70 lg:border-l lg:border-t-0"
                )}
              >
                <p className="px-2 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                  {group.title}
                </p>
                <div className="mt-3 grid gap-1">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-[1rem] px-3 py-2.5 text-sm font-medium text-secondary transition-colors duration-150 hover:bg-primary/[0.06] hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders a hover-activated navigation dropdown for desktop screens.
 */
function DesktopDropdown({
  label,
  items,
  solidHeader,
}: {
  label: string;
  items: { href: string; label: string }[];
  solidHeader: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    setOpen(true);
  };

  const handleClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
      closeTimerRef.current = null;
    }, 180);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
      onFocus={handleOpen}
      onBlur={handleClose}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 hover:text-primary",
          solidHeader ? "text-secondary" : "text-white/85"
        )}
      >
        {label}
        <ChevronDown
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      <div
        className={cn(
          "absolute left-0 top-full z-20 min-w-[252px] pt-3.5 transition duration-200 ease-out",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        )}
      >
        <div className="rounded-[1.35rem] border border-slate-200/80 bg-white/[0.98] p-2 shadow-[0_24px_54px_-30px_rgba(45,101,169,0.42)] backdrop-blur-[8px]">
          <div className="grid gap-0.5">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[1rem] px-3.5 py-2.5 text-sm font-medium text-secondary transition-colors duration-150 hover:bg-primary/[0.06] hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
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
  groups,
  onNavigate,
}: {
  title: string;
  items: { href: string; label: string }[];
  groups?: { title: string; items: { href: string; label: string }[] }[];
  onNavigate: () => void;
}) {
  if (groups?.length) {
    return (
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          {title}
        </p>
        <div className="grid gap-4">
          {groups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-slate-200 p-3">
              <p className="px-1 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                {group.title}
              </p>
              <div className="mt-2 grid gap-2">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-secondary transition hover:bg-primary/5 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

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
