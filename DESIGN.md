# XIE Photo Journal — Design System

## Visual thesis

A quiet digital darkroom: near-black neutral surfaces, warm paper-white type, disciplined spacing, and photography as the only source of color and spectacle.

## Color roles

- Canvas: `#090909`
- Raised canvas: `#11110f`
- Primary text: `#f1efe8`
- Muted text: `#a7a49b`
- Hairline: `rgba(241, 239, 232, 0.18)`
- Light editorial canvas: `#e9e6de`
- Light canvas text: `#171714`

Album artwork supplies all accent color. Do not introduce decorative gradients or unrelated brand colors.

## Typography

Use a single modern system sans stack with Chinese-native fallbacks. Display titles are large, tightly tracked, and light-to-regular weight. Metadata is small, uppercase where appropriate, and widely tracked. Keep body lines between 45 and 68 characters.

## Layout and spacing

- Desktop: 12-column editorial grid with fluid outer gutters.
- Mobile: one clear column; no forced horizontal compositions.
- Use full-bleed media for narrative moments and generous negative space for text.
- Avoid generic cards. Use alignment, scale, dividers, and image cropping for hierarchy.

## Media treatment

Preserve image aspect ratios in album sequences. Full-bleed hero crops may use `object-fit: cover`; single-photo views must use `contain`. Each album controls its own sequence through metadata rather than an automatic masonry algorithm.

## Motion

- Hero: one restrained clip reveal and image settle.
- Scroll: short reveal transitions and slight depth on full-bleed images.
- Navigation: cross-document view transitions where supported.
- Press feedback: `scale(0.97)` over 140ms.
- UI transitions stay under 300ms and animate only `transform`, `opacity`, and color.
- Reduced-motion mode removes parallax, scale, and position movement.

## Responsive and accessibility rules

- Touch targets are at least 44px.
- Hover effects run only on fine pointers.
- All meaningful images have Chinese alt text.
- Single-photo pages support arrow keys, Escape, and swipe gestures.
- Focus is visible and color contrast remains strong over photographs.

## Anti-patterns

Do not add carousels, glassmorphism, pill clusters, floating dashboards, decorative particles, auto-playing motion, excessive rounded cards, or UI color that competes with the photographs.
