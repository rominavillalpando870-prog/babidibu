# BABIDIBU — Design System

## Color Palette

**Strategy**: Committed. Rosa palo carries 30-60% of the visual surface. Rich neutrals, elegant accents.

### Primary
- **Rosa Principal**: #dcaeb0 (OKLCH: 71 0.08 20) — Warmth, femininity, transformation
- **Rosa Oscura**: #a67577 (OKLCH: 54 0.08 20) — Depth, elegance, hover states

### Neutrals (tinted toward rosa)
- **Blanco Cálido**: #faf9f7 (OKLCH: 98.5 0.01 30) — Background, breathe
- **Gris Claro**: #ede8e5 (OKLCH: 92 0.01 25) — Dividers, subtle bg
- **Gris Medio**: #8b7f78 (OKLCH: 55 0.02 40) — Body text, warm
- **Negro Cálido**: #2a2724 (OKLCH: 15 0.02 35) — Headlines, depth

### Accents
- **Oro Rosa**: #c9a581 (OKLCH: 68 0.06 50) — Luxury touch, highlights
- **Blanco**: #ffffff — Critical contrast only

## Typography

- **Typeface**: Avenir (brand typeface from manual)
  - Headlines: Avenir Black / Bold, 1.2–1.4 line-height
  - Body: Avenir Book / Light, 1.6 line-height, 65–75ch width
- **Scale**: 
  - H1: 3.5rem (mobile 2.5rem)
  - H2: 2.5rem (mobile 1.75rem)
  - Body: 1rem
  - Caption: 0.875rem

## Spacing & Rhythm

- **Micro** (4px, 8px): Between inline elements, tight clusters
- **Base** (16px): Default gap, consistent baseline
- **Section** (48px): Between major sections, breathing room
- **Hero** (80–120px): Top/bottom padding, immersive

Vary rhythm; avoid uniform padding.

## Elevation & Shadows

- **No shadow** (z0): Flat backgrounds, dividers
- **Subtle** (z1): Cards, overlays — `0 1px 3px rgba(0,0,0,0.05)`
- **Lift** (z2): Modals, popovers — `0 8px 16px rgba(0,0,0,0.1)`

## Motion

- **Entrance**: fade-in + slight up, 400ms ease-out-quart
- **Hover**: color shift, 200ms ease-out
- **Scroll**: parallax on hero images, fade on section reveals

## Components

- **Buttons**: Filled (rosa) or outline (dark text, rosa border). Rounded corners (8px). Hover: darker rosa.
- **Cards**: Minimal. Border or subtle bg tint only. No shadows by default.
- **Images**: Rounded (12px). Never tiny. Hero images full-width, immersive.
- **Video**: Embedded full-width with rounded corners, autoplay (muted), controls.

## Imagery & Gráficas

- **Photos**: 31 professional shots. Use full-width, immersive. Mix landscape and portrait.
- **Texturas**: Rosa gradients (#d5b0b1 → lighter) as background layers
- **Motivos**: Gráficas complementarias from manual as decorative dividers or accents
- **Video**: Trailer in hero; experience video in prominent section

## Dark Mode

Not required. Light mode only. Physical scene: afternoon light, natural outdoor setting, confidence.

