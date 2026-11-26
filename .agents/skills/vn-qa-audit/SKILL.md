---
name: vn-qa-audit
description: >-
  Use this skill after implementing the VN Trading and Logistics, LLC landing page to audit Core Web Vitals, WCAG 2.2 AA accessibility, modern-web-guidance compliance, responsive reflow, reduced motion, forced colors, and zero visual resemblance to vencatalyst.com.ve.
---

# VN Trading & Logistics — Auditoría Final QA & Awwwards

## Checklist de Verificación Obligatoria

### 1. Compilación y Limpieza de Activos
- [ ] `npm run build` / `astro check` pasan con **0 errores** y **0 warnings** de TypeScript.
- [ ] Cero referencias a URLs temporales de Figma (`/api/mcp/asset/...`).
- [ ] Todas las `<img>` tienen `width`, `height` y `alt` descriptivo (o `alt=""` si son decorativas).

### 2. Core Web Vitals (`performance`)
- [ ] Imagen Hero LCP usa `fetchpriority="high"` y `loading="eager"` (NUNCA `loading="lazy"`).
- [ ] Fuentes WOFF2 críticas tienen `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- [ ] Secciones below-the-fold aplican `content-visibility: auto` con `contain-intrinsic-block-size: auto ...`.
- [ ] Lighthouse objetivo: Performance `>= 98`, Accessibility `100`, Best Practices `100`, SEO `100`.

### 3. Accesibilidad WCAG 2.2 AA (`accessibility`, `forms`, `color`)
- [ ] Contraste `>= 4.5:1` en todo texto normal (incluyendo verde `#1B7A34` sobre `#FFFFFF`/`#F6F8FB`) y `>= 3:1` en bordes de inputs (`#7C8FA9`) e iconos.
- [ ] Navegación completa solo con teclado (`Tab`, `Shift+Tab`, flechas en radios, `Enter`, `Esc` en `<dialog>`) con anillos `:focus-visible` nunca recortados por `clip-path`.
- [ ] Reflow perfecto a `320 CSS px` de ancho y zoom al `200%` sin desbordamiento horizontal ni texto truncado.
- [ ] Test de `prefers-reduced-motion: reduce`: cero contenido atascado en `opacity: 0` y transiciones reducidas/sin movimiento espacial.
- [ ] Test de Windows High Contrast (`forced-colors: active`): todos los bordes, radio cards seleccionadas y foco visibles con colores del sistema.

### 4. Auditoría Anti-Vencatalyst & Bilingüismo
- [ ] Cambiar `ES ⇄ EN` traduce el 100% de la página, actualiza `<html lang>` y `<title>` con `startViewTransition()`.
- [ ] Confirmar visualmente con screenshots en Desktop (`1440×900`) y Mobile (`390×844`) que el sitio refleja la estética luminosa **"Swiss Architectural Precision Ledger"** en Cobalt `#154B9C` + Navy `#0B1F42` + Emerald `#289E47` y **cero** similitud con `vencatalyst.com.ve`.
