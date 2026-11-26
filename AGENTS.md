# AGENTS.md — VN Trading and Logistics, LLC (Workspace Rules & Architecture Contract)

> **Propósito:** Reglas permanentes del proyecto para cualquier agente de diseño o ingeniería frontend que implemente o continúe la landing page corporativa de **VN Trading and Logistics, LLC** en `web_vn`.
> **Estado actual del repositorio:** Este directorio es un paquete de **especificación, diseño y arquitectura sin código** (*zero-code handoff*). El agente implementador deberá construir la web en este workspace siguiendo estrictamente el plan y las specs enlazadas.

---

## 1. Identidad del Cliente & Propósito

- **Razón Social:** VN Trading and Logistics, LLC
- **Actividad Principal:** Procura Internacional, Corretaje Industrial (*Brokerage*), Suministro de Repuestos y Componentes Críticos, Abastecimiento de Materia Prima y Logística Internacional Integral (Aérea/Marítima, Consolidación, Embalaje Industrial y Gestión Documental Export/Import).
- **Naturaleza del Sitio:** Landing page corporativa bilingüe (**Español / English**) de respuesta rápida (*emergency landing page*) diseñada a nivel **Awwwards SOTD** para portafolio de diseño avanzado e ingeniería senior.

---

## 2. Fuente de Verdad en Figma & Activos Locales

### Archivo Figma Oficial
- **URL:** `https://www.figma.com/design/4XvqtHe0gqASQnjvYSbtZc`
- **File Key:** `4XvqtHe0gqASQnjvYSbtZc`
- **Página:** `01 — Landing Page & System` (`0:1`)
- **Estado en Figma:**
  - ✅ **Completado en Figma:** 3 Colecciones de Variables (`Primitives` `VariableCollectionId:1:2`, `Semantic` `VariableCollectionId:1:3`, `Layout` `VariableCollectionId:1:4` — 56 variables `VariableID:1:5`..`VariableID:1:60` con `WEB` code syntax), 11 Text Styles (`display/hero`..`mono/metric`), 3 Effect Styles (`elevation/architectural-card`, `elevation/floating-dossier`, `elevation/cta-cobalt`), y 2 imágenes editoriales generadas con Figma AI (`1:75`, `1:76`).
  - ⏸ **Pendiente de cuota MCP Starter:** La generación automática de los frames visuales (`00 — System & Brand Components`, `Landing Page — Desktop (1440px)`, `Landing Page — Mobile (390px)` y Figma Spec embebida) alcanzó el límite de llamadas MCP del plan Starter. Usa la skill `.agents/skills/vn-figma-canvas-resume/SKILL.md` si el usuario renueva/amplía la cuota y pide completar los frames en Figma; de lo contrario, implementa directamente desde `specs/01..05-*.md` + `assets/`.

### Activos Locales Descargados (Permanentes — sin URLs temporales)
- `assets/brand/vn-logo-reference.jpg` — Fotografía original del logotipo suministrada por el cliente.
- `assets/images/hero-logistics-hub.png` — Fotografía editorial high-key (`1280×1024`, nodo Figma `1:75`). Convertir a `.avif` + `.webp` responsivos en build.
- `assets/images/precision-spare-parts.png` — Fotografía de estudio de repuestos industriales (`1280×960`, nodo Figma `1:76`). Convertir a `.avif` + `.webp` responsivos en build.

---

## 3. Dirección de Arte & Diferenciación frente a `vencatalyst.com.ve`

El sitio toma como referencia de **nivel de acabado, limpieza visual y modernidad** el diseño de agencia contemporánea (espaciado generoso, tipografía monumental de alto contraste, bordes hairline sutiles, cero saturación de cajas anidadas ni pills repetitivos), **sin copiar su estructura, composición ni su paleta**:

| Elemento | Referencia (`vencatalyst.com.ve`) | Identidad Propia VN Trading & Logistics |
|---|---|---|
| **Paleta Corporativa** | Negro `#05070e` + Rojo neón `#ed1939` | **Deep Maritime Navy `#061126` / `#0B1F42`** + **Corporate Cobalt `#154B9C`** + **Signal Emerald `#38C95E` / `#289E47`** (colores oficiales del logotipo) |
| **Logotipo** | Escudo `V` rojo + `VENCATALYST` | **Emblema orbital VN Trading** (arcos concéntricos blancos + núcleo esmeralda sobre Cobalto `#154B9C`) + **`VN TRADING & Logistics`** |
| **Composición Hero** | Split con grafo molecular WebGL | Split editorial asimétrico con tipografía monumental, fotografía `hero-logistics-hub.png` en viewport limpio y dossier minimalista de trazabilidad |
| **Servicios & Especialidades** | 3 cards uniformes + grid 3×2 + lista | Bento asimétrico 2×2 limpio (`01`..`04`) + Showcase fotográfico `precision-spare-parts.png` con índice interactivo de 6 especialidades |
| **Cadena, Misión/Visión, Valores y RFQ** | Marquee + categorías + footer directo | Corredor estratégico de 3 eslabones, díptico editorial Misión/Visión, matriz limpia de 4 valores y terminal RFQ integrada (sin WhatsApp flotante ni watermark gigante) |

---

## 4. Stack Tecnológico & Reglas de Ingeniería (`modern-web-guidance`)

1. **Stack Recomendado:** Astro 5 (Static / SSG ultra-rápido) + TypeScript estricto + CSS moderno con `@layer reset, base, tokens, layout, components, motion, utilities;` (sin resets globales `*` que rompan especificidad).
2. **Consulta Obligatoria a `modern-web-guidance`:** Antes de escribir HTML, CSS o JS cliente, ejecutar `npx.cmd -y modern-web-guidance@latest search "<query>"` y `retrieve "<id>"` cuando se modifique o añada UI nueva, cumpliendo todas las guías ya compiladas en `specs/04-MODERN-WEB-GUIDANCE-COMPLIANCE.md`.
3. **Política de Soporte de Navegadores:** Basada en **Baseline Widely Available** + progressive enhancement para Baseline Newly Available (`animation-timeline`, `@starting-style`, `document.startViewTransition`) con fallbacks nativos verificados (sin `scroll-timeline-polyfill`).
4. **Reglas Duras de CSS & Color:**
   - Usar `color-mix(in oklab, ...)` para tintes/mezclas — **NUNCA** `in oklch` sobre neutros (bug Chromium 565837690).
   - Declarar `animation-timeline` y `animation-range` **después** de la propiedad shorthand `animation`.
   - Declarar `transition-behavior: allow-discrete;` como propiedad separada **después** de `transition`.
   - Soportar `@media (prefers-reduced-motion: no-preference)` / `reduce` caso por caso — **PROHIBIDO** `* { animation-duration: 0.01ms !important; }`.
   - Incluir `@media (forced-colors: active)` para bordes, foco e indicadores.
5. **Accesibilidad & Performance Budgets (WCAG 2.2 AA + CWV):**
   - Contraste mínimo `4.5:1` texto normal (`#1B7A34` sobre blanco/alabastro en vez de `#289E47` para texto pequeño), `3:1` texto grande/iconos/bordes de inputs (`#7C8FA9` sobre `#F6F8FB` o `#FFFFFF`).
   - Objetivos táctiles `>= 48px` en controles móviles y formularios; `font-size: max(1rem, 1em)` en inputs.
   - `LCP < 1.8s` (`fetchpriority="high"`, `loading="eager"`, `<picture>` AVIF/WebP en imagen Hero), `CLS < 0.02` (`width`/`height` explícitos), `INP < 100ms` (cero scroll listeners síncronos bloqueantes).

---

## 5. Mapa de Especificaciones y Skills del Workspace

- Plan Maestro: [PLAN_MAESTRO_IMPLEMENTACION.md](PLAN_MAESTRO_IMPLEMENTACION.md)
- Spec 01 — Marca, Tokens y Sistema Visual: [specs/01-BRAND-AND-DESIGN-SYSTEM.md](specs/01-BRAND-AND-DESIGN-SYSTEM.md)
- Spec 02 — Copy Bilingüe Oficial (ES/EN) y SEO: [specs/02-CONTENT-AND-BILINGUAL-COPY.md](specs/02-CONTENT-AND-BILINGUAL-COPY.md)
- Spec 03 — Coreografía de Animaciones e Interacciones: [specs/03-MOTION-AND-INTERACTION-SPEC.md](specs/03-MOTION-AND-INTERACTION-SPEC.md)
- Spec 04 — Cumplimiento `modern-web-guidance`: [specs/04-MODERN-WEB-GUIDANCE-COMPLIANCE.md](specs/04-MODERN-WEB-GUIDANCE-COMPLIANCE.md)
- Spec 05 — Blueprint de Wireframes Desktop y Mobile: [specs/05-WIREFRAME-AND-LAYOUT-BLUEPRINT.md](specs/05-WIREFRAME-AND-LAYOUT-BLUEPRINT.md)
- Skill Reanudación Figma: `.agents/skills/vn-figma-canvas-resume/SKILL.md`
- Skill Handoff Figma → Código: `.agents/skills/vn-figma-handoff/SKILL.md`
- Skill Desarrollo Frontend Awwwards: `.agents/skills/vn-awwwards-frontend/SKILL.md`
- Skill Auditoría QA & CWV: `.agents/skills/vn-qa-audit/SKILL.md`
