# Belgrade Arbor Component Inventory (reference)

Mapping of belgradearbor.rs sections → New Diganto pages/components.

## Global

| Reference | New Diganto implementation |
|---|---|
| Floating glass pill header (hamburger "Menu", AB monogram, "Inquire" pill, ENG/SRB toggle) | `src/components/site/header.tsx` — logo.png center, Inquire → /contact, ENG/বাংলা toggle (Bengali shows "coming soon" note) |
| Fullscreen menu overlay | Part of header.tsx (NAV_ITEMS links, large serif display links, contact info) |
| Footer (big image backdrop, nav column, socials, disclaimer, ©2026) | `src/components/site/footer.tsx` — WhatsApp/Phone/Email channels |

## Homepage (in order)

| # | Reference section | New Diganto component |
|---|---|---|
| 1 | Hero carousel, 5 numbered slides, giant heading `10.5vw`, scroll progress 0→100% | `home/hero-carousel.tsx` — HERO_SLIDES data |
| 2 | "BELGRADE ARBOR DESIGN" — 3 display statements with CTAs | `home/design-statements.tsx` — DESIGN_STATEMENTS |
| 3 | "Location" + "What's around" (6 places, walk/drive min) | `home/location.tsx` — id="location", WHATS_AROUND |
| 4 | "Residences" (golden heading) + link to /residences | `home/residences-preview.tsx` — 6 property cards |
| 5 | "Office spaces and retails" + link to /business | `home/business-preview.tsx` — BUSINESS_SUMMARY |
| 6 | "Your roots" — largest heading (15rem) | `home/your-roots.tsx` |
| 7 | "Amenities" (anchor #Amenities) | `home/amenities.tsx` — id="amenities", AMENITIES_LIST |
| 8 | "View from above" full-bleed aerial + monogram | `home/view-from-above.tsx` |
| 9 | Installment plan (20/20/20/30/10 stages) + permit PDF link | `home/installment-plan.tsx` (PAYMENT_PLAN) + `home/emi-calculator.tsx` (id="emi", ported EMI logic) |
| 10 | Newsletter "Join the world of…" (First/Last name, Email, consent, "Let's begin") | `home/newsletter.tsx` — front-end only, success state |

## Pages

| Reference | New Diganto route |
|---|---|
| /residences (apartment listing) + /retail-spaces (49 units, filters All/Offices/Retail + Wing A/B/V, result count, empty state) | `/residences` — filters by purpose (All/Buy/Rent/Commercial/Plot) + area; `listings/property-card.tsx`, `listings/filters.tsx` |
| Unit detail (code, m² table, tabs 3D/Layout/Floor, Share, PDF plan, related units, "Submit a request") | `/residences/[id]` — `listings/unit-detail.tsx`, `listings/related-units.tsx`; Photos gallery, Share (clipboard), related units, CTA → /contact?tab=request |
| /business (BUSINESS SPACES, promo video, summary cards Wing A/B/V + Retail, brochure/inquire) | `/business` — BUSINESS_SUMMARY + commercial property highlight (nd-005) |
| /contact — 3 tabs (Request / Callback / Business), 3 consent checkboxes, `?tab=` deep-link | `/contact` — `forms/contact-form.tsx`, tab deep-link via query param, success panel |
| About the investor, privacy policy | `/about-the-investor`, `/privacy-policy` |
| 3D Experience (WebGL) | `/gallery` — photo grid + lightbox modal |

## Data mapping

- SAMPLE_PROPERTIES (6 listings) → residence cards + detail pages. Status badges: Verified / New Launch / Featured.
- NEIGHBORHOODS (Gulshan, Banani, Uttara, Purbachal) → gallery + business/location imagery.
- Contact: +880 1941-911517 · WhatsApp 8801941911517 · munimm247@gmail.com · Level 12, Crystal Palace, Road 140, Gulshan 1, Dhaka 1212.
- Agent: Hasibul Munim.
