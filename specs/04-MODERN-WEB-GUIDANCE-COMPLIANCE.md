# Spec 04 — Matriz de Cumplimiento `modern-web-guidance`

> Consolidado normativo de las **17 guías consultadas** en `modern-web-guidance` para garantizar que el código implementado en `web_vn` cumpla los estándares web modernos (2026+), Baseline, WCAG 2.2 AA y Core Web Vitals.

---

## 1. Arquitectura CSS y Color (`css`, `color`, `visual-effects`)
- **Capas en Cascada (`@layer`):** Declarar orden explícito al inicio del CSS principal: `@layer reset, base, tokens, layout, components, motion, utilities;`.
- **Cero Resets Globales `*`:** Aplicar reglas base solo a selectores específicos (`body`, `h1..h6`, `img`, `button`, `input`, `textarea`), nunca `* { margin: 0; }` ni `* { transition: none; }`.
- **Selectores Modernos:** Usar `:where()` para evitar inflación de especificidad, `:not(:last-child)` en lugar de sobrescrituras, `:has()` para estilado basado en estado hijo (ej. tarjetas radio seleccionadas `label.choice-card:has(:checked)` sin JS), y `@scope` cuando la proximidad importe.
- **Mezcla de Color Segura:** Usar `color-mix(in oklab, ...)` siempre para tintes/estados hover. Nunca `in oklch` sobre neutros (bug Chromium 565837690).
- **Contraste & Forced Colors:**
  - `>= 4.5:1` en texto normal; `>= 3:1` en texto grande (`>= 24px` o `>= 18.66px` bold), iconos y bordes de controles (`#7C8FA9` sobre `#FFFFFF`/`#F6F8FB` o más oscuro).
  - Nunca usar solo color para comunicar errores o estados (añadir icono + texto).
  - Definir `@media (forced-colors: active)` usando keywords del sistema (`Canvas`, `CanvasText`, `Highlight`, `LinkText`, `ButtonText`) para bordes, tarjetas y `:focus-visible` (`outline` visible, ya que `box-shadow` y gradientes desaparecen).
- **Formas:** Usar `corner-shape: squircle;` como progressive enhancement sobre `border-radius`.

## 2. Tipografía y Diseño Responsivo (`typography`, `responsive-design`)
- **Unidades:** Nunca `px` para `font-size`; usar `rem` y `clamp()` con `max <= 2.5 * min` para permitir zoom del navegador al 200% (WCAG 1.4.4).
- **Reflow 320px:** Todo texto y grid debe fluir sin scroll horizontal a `320px` de ancho (evitar `white-space: nowrap` en texto corrido y anchos fijos en contenedores).
- **Alturas Flexibles:** Nunca `height` fijo en botones, badges o cards con texto; usar `min-block-size` (WCAG 1.4.12 Text Spacing).
- **Viewport Móvil:** Usar `100dvh` / `svh` en lugar de `100vh` para soportar barras dinámicas de navegador móvil.
- **Container Queries:** Las tarjetas de servicio y valores deben usar `container-type: inline-size` y reglas `@container` para adaptarse a su ancho real, no al viewport.

## 3. Tarjetas Semánticas (`card`)
- **Raíz `<article>`:** Cada tarjeta de servicio o valor es un `<article>`.
- **Estructura Plana de 4 Regiones:** Hijos directos sin `.card__body` innecesarios (`Media/Badge`, `Header`, `Content`, `Footer`) para poder alinear filas entre tarjetas hermanas mediante `display: grid; grid-template-rows: subgrid; grid-row: span 4;` en el grid Bento 2×2.
- **Choice Cards en Formulario RFQ:** Usar `<label class="choice-card">` con `<input type="radio">` hijo directo y estilado `:has(> :checked)` cambiando `border-color` / `outline` (nunca `border-width`, `padding` o `font-weight` para evitar saltos de layout).

## 4. Formularios Accesibles (`forms`)
- **Semántica:** `<form method="POST">` con `<fieldset>` y `<legend>` como primer hijo para el selector de prioridad (4 radios visibles, cumpliendo la matriz *2–5 opciones = radio buttons visibles*).
- **Etiquetas y Hints:** `<label for="...">` visible antes del input; hint persistente (`aria-describedby`) colocado **encima** del input (para que menús de `autocomplete` no lo tapen); nunca usar `placeholder` como etiqueta.
- **Proximidad Gestalt:** Margen `label ↔ input` menor que margen entre grupos de campos.
- **Autofill y Teclado:** `autocomplete` (`name`, `email`, `organization`), `autocorrect="off" autocapitalize="none" spellcheck="false"` en correo y códigos OEM, `enterkeyhint="next"` / `"send"`, y `font-size: max(1rem, 1em)` (previene zoom automático en iOS) con `min-height: 48px` (`52px` en `@media (pointer: coarse)`).
- **Validación por Eventos:**
  - `input`: **solo limpiar** errores existentes (`setCustomValidity('')` + `aria-invalid="false"`).
  - `blur`: **validar si fue editado**, aplicar `:user-invalid` (nunca `:invalid` crudo antes de interactuar) y actualizar `aria-invalid="true"`.
  - `submit`: bloquear payload inválido, **mover foco al primer campo inválido**, deshabilitar botón *solo tras envío válido en curso* para evitar doble envío, y anunciar resultado en región `role="status" aria-live="polite"`.
- **Seguridad:** Campo honeypot oculto con `tabindex="-1" aria-hidden="true"`, cero handlers inline (`onclick`), sanitización estricta.

## 5. Accesibilidad Global (`accessibility`)
- **Landmarks Únicos:** Un `<header>`, un `<nav aria-label="Principal">`, un `<main id="main-content">` (precedido por skip-link hacia el `<h1>` con `tabindex="-1"`), un `<footer>`. No añadir roles redundantes (`<nav role="navigation">`).
- **SVGs:** Decorativos (`aria-hidden="true"`); informativos (`role="img"` + `<title>` o `aria-label`).
- **Tap Targets:** Mínimo `24×24 CSS px` (objetivo del proyecto: `48×48 CSS px` en móviles/controles).

## 6. Rendimiento Core Web Vitals (`performance`)
- **LCP (`< 1.8s`):** Imagen Hero presente en el HTML inicial dentro de `<picture>` (`.avif` → `.webp` → `.png`), con `fetchpriority="high"`, `loading="eager"`, `width` y `height` explícitos. Preload solo de las fuentes WOFF2 above-the-fold (`crossorigin`).
- **CLS (`< 0.02`):** `width`/`height` y `aspect-ratio` en todas las imágenes; espacio reservado para dossier flotante.
- **INP (`< 100ms`):** Cero JS bloqueante; `@import` prohibido en CSS; `content-visibility: auto` + `contain-intrinsic-block-size: auto <estimado>` en las secciones below-the-fold (`05_Mission_Vision`, `06_Values`, `07_RFQ`, `08_Footer`) para acelerar el renderizado inicial sin saltos de scrollbar.
