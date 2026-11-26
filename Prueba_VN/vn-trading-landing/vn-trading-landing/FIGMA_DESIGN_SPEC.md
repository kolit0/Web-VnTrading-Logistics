# VN Trading and Logistics, LLC — Figma Design System & Implementation Spec

This design system mirrors every CSS custom property in `styles.css` and `figma-tokens.json`, enabling instant import into Figma via **Tokens Studio for Figma** (Variables) or **html.to.design**.

## 1. Artboard & Grid System
| Breakpoint | Frame Width | Columns | Margin | Gutter |
| --- | --- | --- | --- | --- |
| Desktop Editorial | `1440px` | 12 | `60px` (max container `1320px`) | `24px` |
| Tablet | `1024px` | 8 | `36px` | `20px` |
| Mobile | `390px` | 4 | `20px` | `16px` |

## 2. Color System (Derived from Official VN Logo)
- **Brand Cobalt (`#154791`)**: Primary corporate badge & architectural anchors.
- **Maritime Navy (`#0A1D3B`) / Abyss (`#061224`)**: High-authority hero, Mission/Vision contrast band, and footer.
- **Precision Emerald (`#289942` / `#32AE4C`)**: Subtle interactive markers, scroll progress rail, active index highlights (extracted directly from `VN TRADING` logotype).
- **Porcelain (`#F6F7F9`) & Pure White (`#FFFFFF`)**: Airy editorial reading surfaces with tactile micro-grain texture.

## 3. Typography Hierarchy
- **Display**: `Plus Jakarta Sans` (Weights `500`, `600`, `700`) — tight tracking (`-0.035em` on H1, `-0.03em` on H2) for Swiss editorial authority.
- **Body**: `Inter` (Weights `400`, `500`) — `16px–19px` with generous `1.65–1.68` line-height.
- **Technical Indices**: `JetBrains Mono` (`11px–12px`, uppercase, `0.14em` tracking) for section numbers (`01 / QUIÉNES SOMOS`) and logistics tags.

## 4. Motion Choreography
- **Primary Ease**: `cubic-bezier(0.16, 1, 0.3, 1)` (exponential deceleration).
- **Curtain Reveal Ease**: `cubic-bezier(0.76, 0, 0.24, 1)` for preloader lift and `clip-path: inset(...)` photography unmasking.
- **Signature Interactions**:
  1. Masked line-by-line hero headline entrance.
  2. Scroll-linked hero parallax + top 2px emerald progress bar.
  3. Interactive Service Showcase with live photographic crossfade on hover/focus.
  4. Subtle magnetic pull on primary CTA buttons (auto-disabled on touch devices and `prefers-reduced-motion`).
  5. Zero-reload live **ES / EN** bilingual switching across every section and form label.

## 5. Importing Directly into Figma
1. **Variables / Styles**: Open Figma -> Plugins -> **Tokens Studio for Figma** -> Load `figma-tokens.json` -> Push to Figma Variables.
2. **Editable Layers**: Open `index.html` in a browser (or deploy on Netlify/Vercel) -> run Figma plugin **html.to.design** on the URL at `1440px` and `390px` viewports to generate fully editable Auto Layout Figma frames.
