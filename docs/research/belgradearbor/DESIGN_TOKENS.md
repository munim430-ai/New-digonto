# Belgrade Arbor Design Tokens (reference)

Extracted from https://belgradearbor.rs/en (compiled Tailwind CSS + computed styles).

## Palette

| Token | Hex | Usage |
|---|---|---|
| cream | `#fff4d6` | Primary light section background |
| cream-dark | `#ccbf99` | Display headings on cream sections |
| golden | `#a68150` | Display headings, accents, monogram |
| forest | `#60735c` | Buttons, borders, hover fills |
| forest-dark | `#1f261e` | Header glass, dark sections, text |
| forest-deep | `#283321` | Dark section variants |
| sand | `#f4f0db` | Alternate light section background, hero heading text |
| lime | `#e7fd55` | Selection/hover accent |
| ink | `#171717` | Body text on light |

Header glass: `bg-[#1F261E]/80` + `backdrop-blur-lg`, `rounded-[1.75rem]` pill, `fixed top-6 left-1/2 -translate-x-1/2`, `max-w-160`.

## Typography

- UI/body: **Work Sans** (variable), largely uppercase for labels/buttons.
- Display: **Editorial Old** serif (proprietary) → substitute **Cormorant Garamond** (`--font-display`).
- Scale: hero `text-[10.5vw]` desktop / `17vw` mobile; section headings `7.5rem`–`12rem`; "Your roots" up to `15rem`. Uppercase, `leading-[0.95]`, tight tracking.
- Small labels: uppercase, `text-xs`, `tracking-[0.2em]`, muted color.

## Buttons

- Pill: `rounded-full`, uppercase `text-xs` `tracking-[0.2em]`, generous padding `px-8 py-3.5`.
- Variants: outline (dark border/text on light, hover `bg-forest/20`), lightOutline (border-forest, text-sand on dark, hover `bg-forest/40`), gold, solid (bg-forest text-sand).
- Signature hover: "roll-up" — label slides up, duplicate scrolls in from below (implemented as `text-roll-up` utility in globals.css).

## Section rhythm

Alternating backgrounds: cream → sand → dark forest. Generous vertical padding (`py-24 md:py-40`). Full-bleed image sections with headings absolutely positioned over imagery. Thin borders `border-forest-dark/20`, rounded `2xl` cards, `backdrop-blur` overlays.

## Motions

- Hero carousel: numbered slides 01–05, scroll-progress percentage 0%→100%.
- Hamburger: two lines morph to X.
- Transitions 400–600ms eased.
