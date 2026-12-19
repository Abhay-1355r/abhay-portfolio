# DESIGN.md — Visual & Interaction Contract

## Aesthetic Direction
**Tactile Notebook Grid**: Warm dark charcoal paper (`#1b1a18` / `oklch(21.5% 0.008 85)`) overlaid with a subtle `32px` architectural grid, paired with warm yellow accents (`#f3d55c`), soft pastel sticker tags (`mint`, `lilac`, `pink`), and a warm cream light theme (`#f8f5eb`).

## Color Tokens
- **Surfaces**:
  - `--paper`: `#1b1a18` (dark) / `#f8f5eb` (light)
  - `--paper-raised`: `#24221e` (dark) / `#fffdf7` (light)
  - `--paper-card`: solid raised surface with `1px solid var(--rule)`
- **Ink**:
  - `--ink`: `#f4f0e5` / `#24221e`
  - `--ink-muted`: `#c6c0b5` / `#544f46`
  - `--ink-soft`: `#a69f93` / `#666055` (tuned for WCAG AA contrast)
- **Accents**: `--yellow` (`#f3d55c`), `--mint` (`#b3dcca`), `--lilac` (`#d4c4e8`), `--pink` (`#edbdb5`)
- **Color space**: `OKLCH` overrides provided via `@supports (color: oklch(0% 0 0))` with Hex/RGBA fallbacks.

## Typography
- **Display & Body**: `Inter` with fluid `clamp()` sizing on hero and section headings.
- **Technical Metadata / Eyebrows**: `DM Mono` uppercase (`10px–12px`, `letter-spacing` `0.7px–1.5px`).
- **Personal Annotations**: `Kalam` for handwritten captions and stickers.
- **Brand Mark**: `Press Start 2P` (`AS.`).

## Anti-Slop & Hierarchy Rules
- Alternate `Grid ↔ Plain` section backgrounds (`Home`, `Projects`, `Skills`, `Journey`, `Life` on grid; `About`, `Education`, `Experience`, `Resume`, `Contact` on plain).
- Avoid nested card-inside-card boxes: use hairline dividers inside `.education-metrics` and `.journey-now-panel` instead of nested rounded cards.
- Differentiate section rhythms: Skills use icon-badged category cards, while Semester 4 Coursework uses clean top-ruled editorial columns without duplicate icon tiles.

## Motion & Materials
- Sticky `.site-header`: translucent (`blur(22px) saturate(155%)`); mobile drawer is near-opaque (`0.98`) with no stacked blur.
- Fluid springs: `damping ~0.8, response ~0.35s` (`{ type: "spring", duration: 0.35, bounce: 0.2 }`) for modal/lightbox/pill morphing; critically damped (`bounce: 0`) for stationary taps.
