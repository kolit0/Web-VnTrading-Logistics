---
name: vn-awwwards-frontend
description: >-
  Use this skill when building the VN Trading and Logistics, LLC bilingual corporate landing page in code. Enforces the Swiss Architectural Light aesthetic (anti-Vencatalyst), modern-web-guidance best practices, fluid scroll-driven motion, View Transitions ES/EN switching, and accessible RFQ form validation.
---

# VN Trading & Logistics — Frontend Awwwards Runbook

## Antes de Escribir Código
1. Lee `AGENTS.md`, `specs/01-BRAND-AND-DESIGN-SYSTEM.md`, `specs/02-CONTENT-AND-BILINGUAL-COPY.md`, `specs/03-MOTION-AND-INTERACTION-SPEC.md` y `specs/04-MODERN-WEB-GUIDANCE-COMPLIANCE.md`.
2. Consulta `npx.cmd -y modern-web-guidance@latest` si añades cualquier patrón UI no cubierto en `specs/04`.

## Reglas de Implementación por Capa

### 1. Arquitectura CSS (`@layer`)
- Orden obligatorio: `@layer reset, base, tokens, layout, components, motion, utilities;`.
- Prohibido `* { ... }` resets globales y prohibido `* { animation-duration: 0.01ms !important; }`.
- Usar `color-mix(in oklab, ...)` para hovers/tintes (NUNCA `in oklch` sobre neutros).
- Usar `corner-shape: squircle` como progressive enhancement sobre `border-radius`.

### 2. Secciones & Componentes Semánticos
- Topbar flush a sangre (`sticky`, `scroll-padding-top` dinámico) + `<dialog>` nativo (`showModal()`) en móvil.
- Hero LCP: `<picture>` con `.avif`/`.webp`/`.png`, `fetchpriority="high"`, `loading="eager"`, `width` y `height` explícitos + dossier flotante con SVG de telemetría.
- Diagrama de Cadena de Suministro de 3 Eslabones con `timeline-scope` + fallback `IntersectionObserver`.
- Tarjetas Bento `<article>` con `container-type: inline-size` y `grid-template-rows: subgrid; grid-row: span 4;`.
- Matriz de Valores con bordes `1px` compartidos (`gap: 1px`) y marcas `+` SVG en esquinas.
- Formulario RFQ con `<fieldset>` + `<legend>` (4 radios visibles con `:has(:checked)`), hints encima del input, validación en `blur` (`:user-invalid`), limpieza en `input`, foco al primer error en `submit`, y live region `role="status" aria-live="polite"`.

### 3. Bilingüismo Instantáneo (`ES ⇄ EN`)
- Envolver el cambio de idioma en `document.startViewTransition()` actualizando `<html lang>`, `<title>`, `meta[name="description"]` y todos los nodos `[data-i18n]` desde `src/i18n/dictionary.ts`.
- Limpiar `view-transition-name` temporales tras `transition.finished.finally()`.
- Respetar `@media (prefers-reduced-motion: reduce)` anulando animaciones de `::view-transition-*`.

### 4. Prohibición Anti-Vencatalyst
Verifica en cada fase que NO existan: fondo `#05070e`, rojo `#ed1939`, navbar pill flotante, marquee de sectores, carrusel horizontal scroll-jacked, botón WhatsApp flotante ni watermark gigante en footer.
