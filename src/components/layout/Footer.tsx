"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { footerGroups, siteConfig, socialLinks } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

/**
 * Renders the site footer with quick navigation, contact details, and legal links.
 */
export function Footer() {
  return (
    <footer className="mt-16 bg-secondary text-white">
      <div className="section-shell py-14 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_repeat(3,minmax(0,0.85fr))]">
          <div className="space-y-5">
            <Link
              href="/"
              className="inline-flex"
              aria-label="Wawa Power ana sayfa"
            >
              <span className="relative block h-20 w-56 overflow-hidden rounded-2xl bg-white shadow-xl shadow-black/10 ring-1 ring-white/10">
                <Image
                  src={siteConfig.logoPath}
                  alt="Wawa Power logo"
                  fill
                  sizes="224px"
                  className="object-contain px-3 py-2"
                />
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-7 text-white/70">
              {siteConfig.description}
            </p>
            <div className="space-y-2 text-sm text-white/65">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{siteConfig.addressLine}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  onClick={() => trackEvent("phone_click", { location: "footer" })}
                  className="hover:text-white"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="space-y-1">
                  {siteConfig.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      onClick={() =>
                        trackEvent("email_click", { location: "footer", email })
                      }
                      className="block hover:text-white"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-primary/40 hover:bg-primary hover:text-white"
                >
                  <SocialIcon label={item.label} />
                </a>
              ))}
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/45">
                {group.title}
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {group.links.map((link) => {
                  const isExternal =
                    link.href.startsWith("tel:") || link.href.startsWith("mailto:");

                  if (isExternal) {
                    return (
                      <li key={link.href}>
                        <a href={link.href} className="transition hover:text-white">
                          {link.label}
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li key={link.href}>
                      <Link href={link.href} className="transition hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2025 Wawa Power</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/gizlilik-politikasi" className="transition hover:text-white">
              Gizlilik Politikası
            </Link>
            <Link href="/cerez-politikasi" className="transition hover:text-white">
              Çerez Politikası
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Renders compact inline social icons without external icon dependencies.
 */
function SocialIcon({ label }: { label: string }) {
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm10.4 1.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M4.98 3.5A1.48 1.48 0 1 1 5 6.46 1.48 1.48 0 0 1 4.98 3.5ZM3.75 8.25h2.5v12h-2.5v-12Zm6 0h2.4v1.64h.03c.34-.64 1.18-1.86 3.32-1.86 3.56 0 4.22 2.34 4.22 5.38v6.84h-2.5v-6.06c0-1.45-.03-3.32-2.02-3.32-2.02 0-2.33 1.58-2.33 3.21v6.17h-2.5v-12Z" />
    </svg>
  );
}
