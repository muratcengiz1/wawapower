# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Project Overview

**Wawa Power** — a B2B/B2C electrical infrastructure company based in Konya, Turkey. This is a Next.js 14 marketing/service website for EV charging stations, solar energy (GES) consulting, and transformers. The site is Turkish-first.

---

## Development Commands

```bash
npm run dev       # Start development server (localhost:3000)
npm run build     # Production build
npm run start     # Run production server
npm run lint      # ESLint + Prettier check
npm run lint:fix  # Auto-fix lint issues
```

> The project is in the initialization phase — no code exists yet. These are the expected commands once scaffolded with `npx create-next-app`.

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS v3 |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Animations | Framer Motion (sparingly) |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Blog/CMS | MDX |
| Deploy | Vercel |
| Analytics | Vercel Analytics + Google Analytics 4 |

---

## Architecture

### Directory Structure

```
src/
├── app/
│   ├── (site)/              # Route group for public pages
│   │   ├── page.tsx         # Home /
│   │   ├── urunler/         # Products /urunler/...
│   │   ├── hizmetler/       # Services /hizmetler/...
│   │   ├── hakkimizda/      # About
│   │   ├── iletisim/        # Contact
│   │   └── blog/            # MDX blog
│   └── layout.tsx
├── components/
│   ├── ui/                  # shadcn/ui primitives
│   ├── layout/              # Header, Footer, Nav
│   ├── sections/            # Page-level sections (Hero, Features, etc.)
│   └── shared/              # Reusable cross-page components
├── lib/                     # Utilities and helpers
├── data/                    # Product data as typed TypeScript/JSON files
├── types/                   # Shared TypeScript interfaces
└── styles/                  # Global CSS
```

### URL Structure

```
/
/urunler/sarj-istasyonlari/(bireysel-ac|bireysel-dc|ticari-ac|ticari-dc|mobil)/
/urunler/transformatorler/(dagitim|guc)/
/hizmetler/(sarj-istasyonu-kurulum|ges-danismanlik|site-yoneticileri-icin)/
/hakkimizda/
/iletisim/
/blog/
/gizlilik-politikasi/
/cerez-politikasi/
```

Only clean slugs — never `?id=123` query param URLs.

### Product Data Model

```typescript
interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'bireysel-ac' | 'bireysel-dc' | 'ticari-ac' | 'ticari-dc' | 'mobil';
  brand: string;
  power_kw: number;
  current_a: number;
  connector_type: 'Type2' | 'CCS' | 'CHAdeMO' | 'Schuko';
  phases: 1 | 3;
  price?: number;
  price_on_request: boolean;
  features: string[];
  images: string[];
  datasheet_url?: string;
  in_stock: boolean;
  description: string;
  meta_title: string;
  meta_description: string;
}
```

---

## Code Standards

- TypeScript strict mode — no `any` types
- ESLint + Prettier enforced before commits
- All images via `next/image`, all fonts via `next/font` (local load)
- Lazy-load everything below the fold
- Lighthouse targets: Performance 90+, SEO 100, Accessibility 90+

---

## Design System

```
Primary:    #F97316  (orange)
Secondary:  #0F172A  (dark navy)
Accent:     #22C55E  (green — for GES/sustainability)
Background: #F8FAFC
Text:       #1E293B
Muted:      #64748B
```

Fonts: `Inter` / `Plus Jakarta Sans` for headings, `Inter` for body, `JetBrains Mono` for technical content.

---

## SEO Requirements

Every page must have:
- Unique `<title>` max 60 chars: `[Topic] | Wawa Power — Konya`
- Unique `<meta description>` max 160 chars
- Single H1 containing the target keyword
- Schema markup: `LocalBusiness` on all pages, `Product`/`Service` on relevant pages
- OG tags

LocalBusiness schema to include on all pages:
```json
{
  "@type": "LocalBusiness",
  "name": "Wawa Power",
  "address": { "addressLocality": "Konya", "addressCountry": "TR" },
  "areaServed": ["Konya", "Karaman", "Aksaray", "Niğde", "Kayseri"]
}
```

---

## Security & Legal

Required HTTP headers (`next.config.js`):
- `Content-Security-Policy`
- `Strict-Transport-Security`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`

KVKK (Turkish GDPR equivalent) compliance:
- Cookie consent banner on first load (required vs. optional cookie categories)
- `/gizlilik-politikasi/` and `/cerez-politikasi/` pages required
- All forms include mandatory KVKK consent checkbox
- All forms use reCAPTCHA v3

---

## Contact Forms

Required fields: Ad Soyad, Telefon (+ WhatsApp checkbox), E-posta, Şehir/İlçe, Hizmet türü (dropdown), Mesaj, KVKK onayı. Submissions sent via **Resend**.

---

## Business Context

**Products:** EV charging stations (residential AC/DC, commercial AC/DC, mobile) and transformers.

**Services:** Charging station installation (Konya + surrounding provinces), GES solar consulting (end-to-end: feasibility → license → engineering → EPC → operations), and a dedicated B2B package for apartment/site managers.

**Primary CTAs:** "Ücretsiz Keşif İste" (installation), "GES Fizibilite Al" (solar), "Teklif İste" (products). Mobile header: sticky WhatsApp button. Desktop header: sticky "Teklif İste".
