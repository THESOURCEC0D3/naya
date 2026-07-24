# NAYA — Design System

Single source of truth for the visual language of the NAYA retail site.
Every component must conform to this file. Update it whenever a new token,
variant, or pattern is introduced.

## Design Direction

**Warm modern retail.** Clean, confident, and approachable — a carefully
designed local personal-care brand, not a generic ecommerce template and not
a clinical pharmacy. Warm neutrals and deep charcoal carry the identity;
sage appears only as an accent. Inclusive for all genders. Product imagery,
names, and prices are always the visual focus — decoration never competes
with shopping.

Avoid: heavy gradients, glassmorphism, floating-card-everything, excessive
pink, WhatsApp-green as a brand color, animation for its own sake.

## Color Palette

Defined as Tailwind v4 theme tokens in `app/globals.css`.

| Token | Value | Use |
|---|---|---|
| `--color-cream` | `#F8F7F3` | Primary page background |
| `--color-charcoal` | `#1F2421` | Primary text, primary buttons, footer bg |
| `--color-muted` | `#68706A` | Secondary/supporting text |
| `--color-sage` | `#8FA58F` | Accent: eyebrows, hovers, focus rings, small highlights |
| `--color-sage-soft` | `#E7EDE5` | Soft tinted surfaces: image backgrounds, badges, section tints |
| `--color-surface` | `#FFFFFF` | Cards and inputs sitting on cream |
| `--color-line` | `#E5E3DC` | Hairline borders on cream/white |

Contrast commitments (WCAG AA): charcoal on cream 13.9:1, muted on cream
4.9:1, white on charcoal 14.6:1. Sage (`#8FA58F`) is **decorative only** —
never body text on light backgrounds.

## Typography

- **Font:** DM Sans (variable), loaded via `next/font/google` in
  `app/layout.tsx` as `--font-dm-sans`, wired to Tailwind's `font-sans`.
- **Scale** (Tailwind classes):
  - Display / page hero: `text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight`
  - Section heading (h2): `text-2xl sm:text-3xl font-semibold tracking-tight`
  - Card title: `text-base font-semibold`
  - Body: `text-base text-muted`
  - Small / meta: `text-sm text-muted`
  - Eyebrow: `text-xs font-semibold uppercase tracking-[0.2em] text-sage`
- Headings are charcoal; supporting copy is muted. Strong contrast between
  the two is the core typographic move.

## Spacing & Layout

- Container: `mx-auto max-w-6xl px-4 sm:px-6 lg:px-8`
- Section rhythm: `py-14 sm:py-20`
- Grid gaps: `gap-5 sm:gap-6`
- Generous whitespace everywhere; the layout should breathe.

## Border Radius

Restrained rounding — not everything is a pill.

| Element | Radius |
|---|---|
| Buttons | `rounded-full` (pill) |
| Cards | `rounded-2xl` (16px) |
| Images / image wells | `rounded-2xl` (16px), often `rounded-xl` inside cards |
| Inputs / selects | `rounded-xl` (12px) |

## Shadows

Minimal. Cards are flat (`border border-line bg-surface`) by default and
gain `shadow-md` + a 2px lift on hover only. No decorative glows.

## Components

- **Primary button** (`Add to Order`, hero CTA): charcoal bg, cream text,
  pill, `hover:bg-charcoal/90`, smooth 200ms transitions.
- **Secondary button** (`View Details`): white bg, charcoal text, hairline
  border, pill, `hover:border-charcoal`.
- **Text action** (`Order on WhatsApp →`): small muted link with icon,
  `hover:text-charcoal`, underline on hover.
- **Filter pill**: white bg + hairline border; selected = charcoal bg,
  cream text **plus a check icon** (never color alone), `aria-pressed`.
- **Inputs**: white bg, hairline border, `rounded-xl`, sage focus ring.
- **Badges**: `New` = sage-soft bg + charcoal text; `Out of stock` = muted.

## Motion

Framer Motion only. Premium, smooth, subtle, purposeful — same philosophy as
the Jerry'Studio project. Reusable variants live in `lib/motion.ts`:

- `fadeUp` — opacity 0 / y 24 → opacity 1 / y 0
- `staggerContainer` — 0.06s stagger between children
- `scaleIn` — opacity 0 / scale 0.97 → 1
- Easing: `[0.22, 1, 0.36, 1]` (easeOutExpo-like), duration 0.5–0.6s
- Scroll reveals: `whileInView` + `viewport={{ once: true, margin: "-80px" }}`
- Hover: image `scale: 1.04` inside `overflow-hidden` well; card lifts 2px
- Reduced motion: every motion tree is wrapped in
  `<MotionConfig reducedMotion="user">` — transform animation is disabled
  for `prefers-reduced-motion` users automatically.

Motion never competes with product images, names, prices, or CTAs.

## Iconography & Imagery

- **Icons:** lucide-react, `size={16–20}`, `strokeWidth={1.75}` default.
- **Product images:** live in `/public/images`, rendered with `next/image`
  `fill` + `sizes` inside a `aspect-square` sage-soft well, `object-contain`
  so products are never cropped. Consistent aspect ratio keeps cards aligned.

## Accessibility

- WCAG AA contrast minimums (see palette table).
- Focus: visible sage ring (`focus-visible:ring-2 ring-sage ring-offset-2`).
- Selected states never communicated by color alone.
- Semantic landmarks, labeled inputs, real `<button>`/`<a>` elements.
- Site fully usable with animations disabled.
