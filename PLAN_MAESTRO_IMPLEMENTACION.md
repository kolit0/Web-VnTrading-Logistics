# Plan Maestro de Implementación — VN Trading and Logistics, LLC

> **Objetivo:** Ejecutar la implementación completa de la landing page corporativa bilingüe (`ES` / `EN`) de **VN Trading and Logistics, LLC** a nivel **Awwwards (Site of the Day)** y **WCAG 2.2 AA**, partiendo de los tokens/activos ya creados en Figma y del paquete de especificaciones técnicas en `specs/`.
> **Nota:** Este documento **no contiene código final de la web**; define las fases, criterios de aceptación y comandos para que el agente implementador construya la aplicación de forma determinista y verificable.

---

## Resumen de Estado Actual

| Recurso | Estado | Ubicación / ID |
|---|---|---|
| Archivo Figma Oficial | ✅ Creado | `https://www.figma.com/design/4XvqtHe0gqASQnjvYSbtZc` (`fileKey: 4XvqtHe0gqASQnjvYSbtZc`) |
| Variables & Design Tokens | ✅ Creados (56 vars) | Colecciones `Primitives` (`1:2`), `Semantic` (`1:3`), `Layout` (`1:4`) |
| Tipografía & Elevación | ✅ Creados (14 styles) | 11 Text Styles + 3 Effect Styles en `4XvqtHe0gqASQnjvYSbtZc` |
| Imágenes Editoriales AI | ✅ Generadas y guardadas | `assets/images/hero-logistics-hub.png` (`1:75`), `assets/images/precision-spare-parts.png` (`1:76`) |
| Logotipo Referencia | ✅ Guardado | `assets/brand/vn-logo-reference.jpg` |
| Frames Visuales en Figma | ⏸ Pausados por cuota MCP Starter | Reanudable con `.agents/skills/vn-figma-canvas-resume/SKILL.md` |
| Specs & Skills de Ingeniería | ✅ Completas | `AGENTS.md`, `specs/01..05-*.md`, `.agents/skills/*/SKILL.md` |

---

## Fases de Ejecución para el Agente Implementador

### Fase 0 (Opcional) — Reanudación de Lienzo Visual en Figma
- **Cuándo ejecutar:** Solo si el usuario amplió su plan Figma o se restableció la cuota MCP del plan Starter y solicita ver también los frames visuales en Figma antes de codificar.
- **Skill a cargar:** `.agents/skills/vn-figma-canvas-resume/SKILL.md` + `/figma-use` + `/figma-generate-design` + `/figma-spec`.
- **Entregable:** Frames `00 — System & Brand Components`, `Landing Page — Desktop (1440px)`, `Landing Page — Mobile (390px)` y Spec embebida en `4XvqtHe0gqASQnjvYSbtZc`.

---

### Fase 1 — Inicialización del Proyecto & Pipeline de Activos
- **Skills requeridas:** `.agents/skills/vn-awwwards-frontend/SKILL.md` + `modern-web-guidance` (`performance`, `css`).
- **Tareas:**
  1. Inicializar proyecto **Astro 5** con TypeScript estricto (`strict: true`), sin librerías pesadas de animación ni CSS frameworks que dupliquen tokens innecesariamente (arquitectura CSS nativa con `@layer reset, base, tokens, layout, components, motion, utilities;`, o Tailwind v4 CSS-first mapeado 1:1 a los tokens de `specs/01-BRAND-AND-DESIGN-SYSTEM.md`).
  2. Configurar fuentes locales WOFF2 (`Space Grotesk`, `Plus Jakarta Sans`, `IBM Plex Mono`) con subsetting Latino y `<link rel="preload" as="font" type="font/woff2" crossorigin>` únicamente para los pesos críticos above-the-fold.
  3. Procesar `assets/images/hero-logistics-hub.png` y `assets/images/precision-spare-parts.png` generando variantes responsivas `.avif` y `.webp` (`640w`, `960w`, `1280w`) sin eliminar los originales de `assets/`.
  4. Reconstruir el logotipo corporativo (`assets/brand/vn-logo-reference.jpg`) como componente SVG vectorial limpio (`BrandLogo.astro`) con 3 variantes (`original-badge`, `light-header`, `dark-footer`), preservando los anillos orbitales blancos concéntricos sobre Cobalto `#154B9C` y la tipografía `"VN TRADING"` (Esmeralda), `"&"` y `"Logistics"`.
- **Criterio de Aceptación:** `npm run build` compila en `< 5s` con cero errores TS; fuentes y variantes AVIF/WebP verificadas en `dist/`.

---

### Fase 2 — Tokens de Diseño, Capa Base & Sistema Anti-Vencatalyst
- **Specs de referencia:** `specs/01-BRAND-AND-DESIGN-SYSTEM.md`, `specs/04-MODERN-WEB-GUIDANCE-COMPLIANCE.md`.
- **Tareas:**
  1. Implementar los 56 tokens de Figma (`--vn-*`, `--color-*`, `--space-*`, `--radius-*`) en `:root` dentro de `@layer tokens`.
  2. Implementar escala tipográfica fluida con `clamp()` garantizando que `max <= 2.5 * min` (WCAG 1.4.4 zoom 200%), `line-height` unitless, `text-wrap: balance` solo en headings sin caja y `text-wrap: pretty` en párrafos.
  3. Configurar `@media (forced-colors: active)` con tokens del sistema (`Canvas`, `CanvasText`, `Highlight`, `LinkText`) para hairlines, tarjetas y anillos `:focus-visible`.
  4. Verificar visualmente que **cero** patrones prohibidos de Vencatalyst existan (sin fondo oscuro principal, sin rojo neón, sin pill navbar flotante, sin marquee, sin scroll horizontal en servicios, sin WhatsApp flotante).
- **Criterio de Aceptación:** Auditoría de contraste WCAG 2.2 AA (`>= 4.5:1` texto, `>= 3:1` controles/iconos) en todos los pares de tokens.

---

### Fase 3 — Primitivas Reutilizables & Componentes Arquitectónicos
- **Specs de referencia:** `specs/04-MODERN-WEB-GUIDANCE-COMPLIANCE.md` (`card`, `forms`, `accessibility`), `specs/05-WIREFRAME-AND-LAYOUT-BLUEPRINT.md`.
- **Tareas:**
  1. Construir componentes reutilizables en `src/components/ui/`:
     - `EyebrowTag.astro`: indicador esmeralda + etiqueta monoespaciada.
     - `ActionButton.astro`: variantes `primary-cobalt`, `secondary-outline`, `emergency-emerald`, `dark-white` con `min-block-size: 48px` (sin `height` fijo para soportar WCAG 1.4.12 Text Spacing).
     - `ServiceCard.astro`: raíz `<article>` con 4 regiones directas, `container-type: inline-size`, `@container` adaptativo y `subgrid` de filas para alineación perfecta en el Bento 2×2.
     - `ValueCrosshairCell.astro`: celda suiza con marcas de registro `+` en esquinas y métrica SLA.
     - `KpiCell.astro`: celda de telemetría operativa del Hero.
     - `Topbar.astro` + `MobileDrawer.astro`: barra flush a sangre + `<dialog>` nativo con `showModal()`.
- **Criterio de Aceptación:** Cada tarjeta y botón soporta zoom al 200% y reflow a `320px` sin desbordamiento ni recorte.

---

### Fase 4 — Ensamblaje de las 8 Secciones & Motor Bilingüe (`ES` / `EN`)
- **Specs de referencia:** `specs/02-CONTENT-AND-BILINGUAL-COPY.md`, `specs/05-WIREFRAME-AND-LAYOUT-BLUEPRINT.md`.
- **Tareas:**
  1. Crear diccionario tipado `src/i18n/dictionary.ts` con el 100% del copy oficial en Español e Inglés del perfil corporativo (Perfil Comercial, Misión, Visión, 4 Servicios Clave, 4 Valores Corporativos, microcopy RFQ y metadata SEO).
  2. Ensamblar las 8 secciones en orden semántico dentro de un único `<main id="main-content">` (con skip-link accesible y jerarquía estricta `<h1>` → `<h2>` → `<h3>`):
     1. `01_Architectural_Header`
     2. `02_Hero_Swiss_Ledger` (imagen LCP `<picture fetchpriority="high" loading="eager">` + dossier flotante)
     3. `03_About_And_Supply_Corridor` (Quiénes Somos + diagrama de 3 eslabones)
     4. `04_Core_Services_Bento` (Bento 2×2 + tira técnica de repuestos con `precision-spare-parts`)
     5. `05_Mission_Vision_Charter` (díptico Alabastro/Cobalto)
     6. `06_Corporate_Values_Crosshair_Matrix` (matriz 2×2 con cruces `+`)
     7. `07_Emergency_Procurement_RFQ_Desk` (terminal de cotización de urgencias)
     8. `08_Corporate_Footer` (Deep Navy `#0B1F42` 4 columnas)
  3. Añadir datos estructurados Schema.org (`Organization` + `OfferCatalog`) y etiquetas OpenGraph bilingües.
- **Criterio de Aceptación:** Cambio de idioma actualiza `<html lang="es|en">`, `<title>`, y todos los textos visibles sin pérdida de contenido.

---

### Fase 5 — Coreografía de Animaciones Fluidas (`motion` + `View Transitions`)
- **Specs de referencia:** `specs/03-MOTION-AND-INTERACTION-SPEC.md`.
- **Tareas:**
  1. **Scroll Progress Hairline:** barra superior `2px` en `#154B9C`/`#289E47` con `animation-timeline: scroll()` + fallback JS.
  2. **Shrinking Architectural Topbar:** reducción fluida sobre `0px 120px` en `scroll(block root)` + `scroll-padding-top` sincronizado (WCAG 2.4.11 Focus Not Obscured).
  3. **Scrollytelling 3-Stage Supply Corridor:** `view-timeline` con nombre + `timeline-scope` en el ancestro común + fallback `IntersectionObserver` (nunca `scroll-timeline-polyfill`).
  4. **Revelados de Sección (`clip-path` + `translate`/`opacity`):** estrictamente en propiedades del compositor; los anillos `:focus-visible` se dibujan en padres sin `clip-path`.
  5. **Mobile Drawer `<dialog>`:** animación `@starting-style` + `transition-behavior: allow-discrete` (separado) + `overlay` + fallback `canTransitionDisplay()` (`[data-closing]`) para Firefox.
  6. **Cambio de Idioma `ES ⇄ EN`:** envuelto en `document.startViewTransition()` con `view-transition-name` en elementos clave, limpieza tras `finished`, restauración de foco accesible y desactivación bajo `@media (prefers-reduced-motion: reduce)`.
- **Criterio de Aceptación:** `60fps` sostenidos en scroll/interacciones sin layout thrashing; con `prefers-reduced-motion: reduce` todo contenido permanece visible (`opacity: 1`).

---

### Fase 6 — Terminal RFQ de Emergencia & Validación Accesible
- **Specs de referencia:** `specs/02-CONTENT-AND-BILINGUAL-COPY.md`, `specs/04-MODERN-WEB-GUIDANCE-COMPLIANCE.md` (`forms`).
- **Tareas:**
  1. Construir `<form>` con `<fieldset>` + `<legend>` de 4 radios visibles (`Parada de Planta (Urgente)`, `Repuestos y Componentes`, `Materia Prima`, `Logística y Consolidación`).
  2. Etiquetas `<label for="...">` explícitas, hints persistentes **encima** del input (`aria-describedby`), `autocomplete` apropiado, `autocorrect="off"`/`spellcheck="false"` en correo/N° de parte, honeypot `tabindex="-1" aria-hidden="true"`.
  3. Matriz de eventos: limpiar errores en `input`, validar en `blur` (si fue editado) usando `:user-invalid` + `ValidityState`, bloquear en `submit` si es inválido moviendo foco al primer campo con error, y anunciar éxito/error en región `role="status" aria-live="polite"`.
- **Criterio de Aceptación:** Operable 100% con teclado (`Tab`, `Shift+Tab`, flechas en radios, `Enter`) y lector de pantalla.

---

### Fase 7 — Auditoría Final Nivel Awwwards & Cierre QA
- **Skill requerida:** `.agents/skills/vn-qa-audit/SKILL.md`.
- **Tareas:**
  1. Verificación visual en navegador real (Desktop `1440×900`, Laptop `1280×720`, Mobile `390×844` y `320×568`).
  2. Auditoría Lighthouse / Chrome DevTools: Performance `>= 98`, Accessibility `100`, Best Practices `100`, SEO `100`.
  3. Verificación manual de `prefers-reduced-motion`, `forced-colors: active` y zoom al `200%`.

---

## Prompts Listos para Ejecutar por el Siguiente Agente

### Prompt A — Implementar la Landing Page Completa (Recomendado)
> *"Lee `AGENTS.md`, `PLAN_MAESTRO_IMPLEMENTACION.md` y todas las specs en `specs/01..05-*.md`. Activa las skills `.agents/skills/vn-figma-handoff/SKILL.md`, `.agents/skills/vn-awwwards-frontend/SKILL.md` y `.agents/skills/vn-qa-audit/SKILL.md`. Ejecuta las Fases 1 a 7 para construir la landing page bilingüe (ES/EN) de nivel Awwwards de VN Trading and Logistics, LLC en este workspace usando los activos locales en `assets/` y cumpliendo estrictamente las guías de `modern-web-guidance` y la regla Anti-Vencatalyst. Al terminar, verifica build, accesibilidad, Core Web Vitals y captura screenshots desktop y mobile para validar visualmente."*

### Prompt B — (Opcional) Completar Frames en Figma tras Renovar Cuota MCP
> *"Lee `AGENTS.md` y activa `.agents/skills/vn-figma-canvas-resume/SKILL.md` junto con `/figma-use`, `/figma-generate-design` y `/figma-spec`. Completa los frames `00 — System & Brand Components`, `Landing Page — Desktop (1440px)`, `Landing Page — Mobile (390px)` y la Spec embebida en el archivo Figma `4XvqtHe0gqASQnjvYSbtZc` reutilizando las colecciones de variables, estilos e imágenes (`1:75`, `1:76`) ya creados."*
