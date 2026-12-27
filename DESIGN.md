# Design System — Wilmer Ogosi Portafolio

## Direction
High-contrast combination of crisp pure white (`#FFFFFF`) canvas and neutral matte carbon (`#111111`) anchor surfaces (floating frosted pill header, flagship project showcase with real screenshot, primary buttons, and dark contact footer band), inspired by `darkminimal.vercel.app` (carbon tone) and `ogosident.com` (light/dark alternation + blur header on scroll).

## Tokens
- `--color-canvas`: `#FFFFFF` (main light background)
- `--color-surface`: `#F5F5F5` (secondary neutral light surface)
- `--color-line`: `#E5E5E5` (light hairline divider)
- `--color-carbon`: `#111111` (dark anchor surface, primary CTA on light)
- `--color-carbon-elev`: `#1A1A1A` (elevated surface inside dark band)
- `--color-carbon-line`: `#2A2A2A` (dark hairline divider)
- `--color-ink`: `#111111` (primary text on white)
- `--color-ink-muted`: `#525252` (secondary text on white, >7:1 contrast)
- `--color-ink-inv`: `#FAFAFA` (primary text on carbon)
- `--color-ink-inv-muted`: `#A3A3A3` (secondary text on carbon, >7:1 contrast)

## Typography
- Display headings: `Bricolage Grotesque` (tight tracking `-0.025em`, sentence case)
- Body & UI: `DM Sans`
- Numeric dates / hours: `JetBrains Mono` (`tabular-nums`, metadata only)

## Rules
- Floating carbon header uses pure white nav links (`#FFFFFF`, active item subtle `bg-white/20` pill, subtle text drop shadow for legibility) and transitions to frosted translucent blur (`bg-carbon/55 backdrop-blur-md backdrop-saturate-150 border-white/25`) when `scrollY > 24`. No decorative status dots.
- Real production screenshots (`public/projects/*.png`) ground all three projects with explicit dimensions, `aspect-[16/9.5]`, and `loading="lazy"`.
- No gradients, no neon cyan/purple, no one-sided colored stripes, no nested boxes, no emoji, no AI buzzwords, no certificate codes/IDs, no DNI.
- Responsive across mobile (`<640px`), tablet (`640–1024px`), and desktop (`>=1024px`) with `>=44px` tap targets.
