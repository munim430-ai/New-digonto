# New Diganto — Luxury Real Estate & Property Advisory

A premium editorial-style real estate website for **New Diganto Real Estate Ltd.** (নতুন দিগন্ত — "New Horizon"), Dhaka, Bangladesh. Built with the [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (Next.js 16 + React 19 + Tailwind CSS v4), styled after the Belgrade Arbor design language: floating glass header, vw-scaled serif display typography, alternating cream/sand/forest palette, and a multi-page listing experience.

## Pages

| Route | Content |
|---|---|
| `/` | Hero carousel (5 slides, scroll progress), design statements, location + what's around, residences preview, business spaces, amenities, installment plan, EMI calculator, newsletter |
| `/residences` | Filterable listings (type + area) with verified/new badges |
| `/residences/[id]` | Detail pages for all 6 properties — gallery, features, amenities, agent, WhatsApp CTA, related units |
| `/business` | Commercial spaces — flagship office floor, stats, lifestyle section |
| `/gallery` | Photo gallery with lightbox |
| `/contact` | 3-tab request form (Request / Callback / Business) with consent checkboxes; `?tab=` deep-links |
| `/about-the-investor` | Company story, principles, advisor profile |
| `/privacy-policy` | Privacy policy |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (standalone output)
npm run start      # serve production build
npm run check      # lint + typecheck + build
```

Requires Node ≥ 24.

## Structure

- `src/data/` — original business data (`properties.ts`, `site.ts`)
- `src/components/site/` — shared shell (header, footer, primitives)
- `src/components/home/` — homepage sections
- `src/components/listings/` — listing cards, filters, detail views
- `src/components/forms/` — contact form
- `docs/research/belgradearbor/` — design reference documentation

## Contact

New Diganto Real Estate Ltd. · Level 12, Crystal Palace, Road 140, Gulshan 1, Dhaka 1212
+880 1941-911517 · munimm247@gmail.com · WhatsApp: 8801941911517
