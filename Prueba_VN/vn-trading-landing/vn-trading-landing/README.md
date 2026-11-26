# VN Trading and Logistics, LLC — Emergency Landing Page

Bilingual (`ES / EN`) corporate landing page built with semantic HTML5, Vanilla CSS, and zero-dependency 60fps JavaScript.

## Structure
- `index.html` — Semantic HTML5 landing page with SEO metadata, Open Graph tags, and JSON-LD Organization schema.
- `styles.css` — Complete design system aligned 1:1 with `figma-tokens.json`.
- `main.js` — Scroll choreography, interactive service showcase, bilingual ES/EN toggle, and RFQ summary builder.
- `assets/vn-logo.svg` — Vectorized official VN Trading & Logistics brand logo.
- `assets/*.webp` & `assets/*.jpg` — Optimized industrial & logistics photography.
- `figma-tokens.json` — W3C / Tokens Studio for Figma design tokens.
- `FIGMA_DESIGN_SPEC.md` — Artboard grids, typography styles, color palette, and Figma import workflow.

## Instant Deployment (Emergency Launch)
This is a 100% static site with zero build step required:
- **Netlify Drop**: Drag and drop the `vn-trading-landing/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel**: Run `npx vercel` inside `vn-trading-landing/`.
- **Cloudflare Pages / cPanel / S3**: Upload all files preserving the `assets/` subfolder.

## Updating Contact Email
In `main.js`, update `sales@vntradinglogistics.com` to the official destination inbox for RFQ submissions.
