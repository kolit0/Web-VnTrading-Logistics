# Spec 01 — Marca, Sistema de Diseño y Tokens (VN Trading and Logistics, LLC)

> **Dirección de Arte:** *"Swiss Architectural Precision Ledger"* — Precisión de ingeniería logística, transparencia corporativa y claridad luminosa de alto nivel editorial.
> **Archivo Figma Vinculado:** `https://www.figma.com/design/4XvqtHe0gqASQnjvYSbtZc` (`fileKey: 4XvqtHe0gqASQnjvYSbtZc`)

---

## 1. Anatomía y Reconstrucción Vectorial del Logotipo (`assets/brand/vn-logo-reference.jpg`)

El logotipo original proporcionado por el cliente consta de una cápsula horizontal azul cobalto con un emblema orbital a la izquierda y un lockup tipográfico apilado a la derecha:

1. **Contenedor Base (Original Badge):**
   - Rectángulo horizontal con esquinas suaves (`border-radius: 10px`–`12px`), relleno **Corporate Maritime Cobalt `#154B9C`**.
2. **Emblema Orbital (Isotipo Izquierdo):**
   - Dos arcos/anillos crecientes concéntricos blancos abiertos hacia la derecha (`C`-shaped crescent waves), envolviendo una esfera sólida interior en **Deep Cobalt `#0E3570`** con filete blanco, creando sensación de flujo global continuo y precisión logística.
3. **Lockup Tipográfico (Lado Derecho):**
   - Línea superior: **`VN TRADING`** en tipografía geométrica ancha/bold en **Signal Supply Emerald** (`#38C95E` sobre fondo cobalto para máxima vibrancia visual del logo original, equivalente a `#289E47` en impresión).
   - Línea central: **`&`** centrado en blanco puro `#FFFFFF`, peso medio.
   - Línea inferior: **`Logistics`** en tipografía geométrica ancha bold en blanco puro `#FFFFFF`.
4. **Variantes Requeridas en Código (SVG inline accesible):**
   - `original-badge`: Fiel al original para presentaciones de marca y tarjetas de contacto corporativo.
   - `light-header`: Emblema en cuadrado redondeado Cobalto `#154B9C` (con ondas blancas y núcleo esmeralda `#38C95E`) + texto **`VN TRADING`** (`#154B9C`) y **`& LOGISTICS, LLC`** (`#1B7A34` AA-safe) sobre fondo claro `#FFFFFF`.
   - `dark-footer`: Versión de alto contraste optimizada sobre fondo **Deep Industrial Navy `#0B1F42`** en el footer.

---

## 2. Arquitectura de Color y Tokens de Figma (56 Variables)

### 2.1 Colección 1: `Primitives` (`VariableCollectionId:1:2`, Modo `Default`)

| Token Figma | Variable ID | Hex | Código CSS (`WEB` Syntax) | Uso Principal |
|---|---|---|---|---|
| `cobalt/700` | `VariableID:1:5` | `#0E3570` | `var(--vn-cobalt-700)` | Hover primario, núcleo isotipo |
| `cobalt/600` | `VariableID:1:6` | `#154B9C` | `var(--vn-cobalt-600)` | **Azul Oficial del Logo**, CTA primario, placa Visión |
| `cobalt/500` | `VariableID:1:7` | `#1E62C6` | `var(--vn-cobalt-500)` | Acentos interactivos, focus highlights |
| `cobalt/100` | `VariableID:1:8` | `#E6EFFB` | `var(--vn-cobalt-100)` | Texto secundario sobre superficies oscuras |
| `cobalt/50` | `VariableID:1:9` | `#F2F7FD` | `var(--vn-cobalt-50)` | Tinte suave para badges de iconos |
| `navy/950` | `VariableID:1:10` | `#07142B` | `var(--vn-navy-950)` | Sombras profundas de elevación |
| `navy/900` | `VariableID:1:11` | `#0B1F42` | `var(--vn-navy-900)` | **Tinta principal de texto** y fondo del Footer |
| `navy/800` | `VariableID:1:12` | `#132E5E` | `var(--vn-navy-800)` | Bordes hairline sobre superficies Navy |
| `emerald/700` | `VariableID:1:13` | `#1B7A34` | `var(--vn-emerald-700)` | **Verde AA-Safe (`>= 4.5:1`)** para texto pequeño sobre claro |
| `emerald/600` | `VariableID:1:14` | `#289E47` | `var(--vn-emerald-600)` | **Verde Oficial del Logo**, botones de emergencia, indicadores |
| `emerald/400` | `VariableID:1:15` | `#38C95E` | `var(--vn-emerald-400)` | Acento esmeralda sobre fondo Cobalto / Navy |
| `emerald/50` | `VariableID:1:16` | `#EAF8EE` | `var(--vn-emerald-50)` | Fondo de pills de estado operativo |
| `neutral/0` | `VariableID:1:17` | `#FFFFFF` | `var(--vn-neutral-0)` | Superficies elevadas (cards, topbar, RFQ) |
| `neutral/50` | `VariableID:1:18` | `#F6F8FB` | `var(--vn-neutral-50)` | **Canvas principal Alabaster Vellum** |
| `neutral/100` | `VariableID:1:19` | `#EDF2F9` | `var(--vn-neutral-100)` | Superficie sutil (pills de índice, inputs hover) |
| `neutral/200` | `VariableID:1:20` | `#D5DFEC` | `var(--vn-neutral-200)` | **Hairlines arquitectónicos 1px** |
| `neutral/400` | `VariableID:1:21` | `#7C8FA9` | `var(--vn-neutral-400)` | **Bordes de controles (`>= 3:1` contraste UI)** |
| `neutral/600` | `VariableID:1:22` | `#4A5E78` | `var(--vn-neutral-600)` | Texto terciario / hints (`>= 4.5:1` sobre `#FFFFFF`) |
| `neutral/700` | `VariableID:1:23` | `#334760` | `var(--vn-neutral-700)` | Texto secundario de cuerpo |
| `status/urgent` | `VariableID:1:24` | `#C93B2B` | `var(--vn-status-urgent)` | Estado de error / alerta parada de planta |
| `status/urgent-bg` | `VariableID:1:25` | `#FDF0EE` | `var(--vn-status-urgent-bg)` | Fondo suave de alerta / validación |

### 2.2 Colección 2: `Semantic` (`VariableCollectionId:1:3`, Aliased)

| Token Semántico | Variable ID | Alias Primitivo | Scopes Figma | CSS Variable (`WEB`) |
|---|---|---|---|---|
| `color/bg/canvas` | `VariableID:1:26` | `neutral/50` | `FRAME_FILL, SHAPE_FILL` | `var(--color-bg-canvas)` |
| `color/bg/surface` | `VariableID:1:27` | `neutral/0` | `FRAME_FILL, SHAPE_FILL` | `var(--color-bg-surface)` |
| `color/bg/subtle` | `VariableID:1:28` | `neutral/100` | `FRAME_FILL, SHAPE_FILL` | `var(--color-bg-subtle)` |
| `color/bg/navy` | `VariableID:1:29` | `navy/900` | `FRAME_FILL, SHAPE_FILL` | `var(--color-bg-navy)` |
| `color/bg/cobalt` | `VariableID:1:30` | `cobalt/600` | `FRAME_FILL, SHAPE_FILL` | `var(--color-bg-cobalt)` |
| `color/bg/emerald-tint` | `VariableID:1:31` | `emerald/50` | `FRAME_FILL, SHAPE_FILL` | `var(--color-bg-emerald-tint)` |
| `color/bg/cobalt-tint` | `VariableID:1:32` | `cobalt/50` | `FRAME_FILL, SHAPE_FILL` | `var(--color-bg-cobalt-tint)` |
| `color/text/primary` | `VariableID:1:33` | `navy/900` | `TEXT_FILL` | `var(--color-text-primary)` |
| `color/text/secondary` | `VariableID:1:34` | `neutral/700` | `TEXT_FILL` | `var(--color-text-secondary)` |
| `color/text/muted` | `VariableID:1:35` | `neutral/600` | `TEXT_FILL` | `var(--color-text-muted)` |
| `color/text/on-dark` | `VariableID:1:36` | `neutral/0` | `TEXT_FILL` | `var(--color-text-on-dark)` |
| `color/text/on-dark-muted` | `VariableID:1:37` | `cobalt/100` | `TEXT_FILL` | `var(--color-text-on-dark-muted)` |
| `color/text/brand-cobalt` | `VariableID:1:38` | `cobalt/600` | `TEXT_FILL, SHAPE_FILL` | `var(--color-text-brand-cobalt)` |
| `color/text/brand-emerald` | `VariableID:1:39` | `emerald/700` | `TEXT_FILL, SHAPE_FILL` | `var(--color-text-brand-emerald)` |
| `color/accent/emerald` | `VariableID:1:40` | `emerald/600` | `FRAME_FILL, SHAPE_FILL, STROKE_COLOR` | `var(--color-accent-emerald)` |
| `color/accent/emerald-bright` | `VariableID:1:41` | `emerald/400` | `TEXT_FILL, SHAPE_FILL` | `var(--color-accent-emerald-bright)` |
| `color/border/hairline` | `VariableID:1:42` | `neutral/200` | `STROKE_COLOR, FRAME_FILL, SHAPE_FILL` | `var(--color-border-hairline)` |
| `color/border/control` | `VariableID:1:43` | `neutral/400` | `STROKE_COLOR` | `var(--color-border-control)` |
| `color/border/brand` | `VariableID:1:44` | `cobalt/600` | `STROKE_COLOR` | `var(--color-border-brand)` |
| `color/border/on-dark` | `VariableID:1:45` | `navy/800` | `STROKE_COLOR` | `var(--color-border-on-dark)` |

### 2.3 Colección 3: `Layout` (`VariableCollectionId:1:4`)

- **Espaciado (`GAP`):** `space/xs` (`4px`), `space/sm` (`8px`), `space/md` (`12px`), `space/base` (`16px`), `space/lg` (`24px`), `space/xl` (`32px`), `space/2xl` (`48px`), `space/3xl` (`64px`), `space/4xl` (`80px`), `space/section` (`112px`).
- **Radios (`CORNER_RADIUS`):** `radius/none` (`0px`), `radius/sm` (`6px`), `radius/md` (`10px`), `radius/lg` (`14px`), `radius/pill` (`999px`).
- **Progressive Enhancement en CSS:** Aplicar `corner-shape: squircle;` en cards y botones donde esté soportado (`visual-effects`/`css` guidance).

### 2.4 Reglas de Mezcla Dinámica y Gradientes (`modern-web-guidance`)
- Para generar tintes o hovers dinámicos: usar **`color-mix(in oklab, var(--color-bg-cobalt), white 12%)`**.
- **Prohibido usar `in oklch` al mezclar con neutros** (debido al bug Chromium 565837690 donde colores de bajo croma resuelven el tono a `0deg` magenta-rojo).
- Para gradientes en `in oklab`, usar el fallback con variable CSS `@supports (background: linear-gradient(in oklab, white, black))`.

---

## 3. Escala Tipográfica Fluida y Estilos de Figma

| Estilo Figma | Familia / Peso | Desktop (Figma) | Mobile (Figma) | Fórmula CSS Fluida (`clamp()`) | Line-Height (Unitless) |
|---|---|---|---|---|---|
| `display/hero` | Space Grotesk Bold | `60px` | `36px` | `clamp(2.25rem, 1.45rem + 2.5vw, 3.75rem)` | `1.07` |
| `heading/h2` | Space Grotesk Bold | `42px` | `28px` | `clamp(1.75rem, 1.25rem + 1.5vw, 2.625rem)` | `1.10` |
| `heading/h3` | Space Grotesk Bold | `22px` | `20px` | `clamp(1.25rem, 1.15rem + 0.35vw, 1.375rem)` | `1.25` |
| `body/lead` | Plus Jakarta Sans Regular | `18px` | `17px` | `clamp(1.0625rem, 1rem + 0.2vw, 1.125rem)` | `1.60` |
| `body/base` | Plus Jakarta Sans Regular | `16px` | `16px` | `1rem` | `1.62` |
| `body/sm` | Plus Jakarta Sans Regular | `14px` | `14px` | `0.875rem` | `1.55` |
| `label/ui` | Plus Jakarta Sans SemiBold | `14px` | `14px` | `0.875rem` | `1.40` |
| `mono/eyebrow` | IBM Plex Mono SemiBold | `12px` | `12px` | `0.75rem` (`letter-spacing: 0.1em`) | `1.33` |
| `mono/metric` | Space Grotesk Bold | `34px` | `28px` | `clamp(1.75rem, 1.4rem + 1vw, 2.125rem)` | `1.12` |

> **Regla WCAG 1.4.4 (Zoom 200%):** En todas las fórmulas `clamp()`, el máximo es `<= 2.5x` el mínimo y nunca se usa `px` para `font-size`.
> **Regla WCAG 1.4.12 (Text Spacing):** Ningún botón, badge o tarjeta usa `height` fijo; usar `min-block-size` para crecer ante `line-height: 1.5` y `letter-spacing: 0.12em`.
> **Wrapping:** `text-wrap: balance` solo en headings sin caja contenedora; `text-wrap: pretty` en párrafos de lectura (limitados a `max-width: 65ch`).

---

## 4. Estilos de Elevación (Figma Effect Styles)

- `elevation/architectural-card`: `0 1px 2px rgb(11 31 66 / 0.04), 0 12px 32px -4px rgb(11 31 66 / 0.06)`
- `elevation/floating-dossier`: `0 20px 48px -8px rgb(11 31 66 / 0.14)`
- `elevation/cta-cobalt`: `0 8px 20px -4px rgb(21 75 156 / 0.24)`

---

## 5. Matriz de Diferenciación Anti-Vencatalyst (Auditoría Visual)

| Eje de Diseño | Vencatalyst (`vencatalyst.com.ve`) | VN Trading & Logistics (Este Proyecto) |
|---|---|---|
| **Polaridad Lumínica** | Modo oscuro continuo (`#05070e`) | **Light-First Arquitectónico** (`#F6F8FB` + `#FFFFFF`) |
| **Paleta Cromática** | Rojo neón `#ed1939` + gris plata | **Cobalto `#154B9C` + Navy `#0B1F42` + Esmeralda `#289E47`** |
| **Navegación Superior** | Cápsula flotante `rounded-2xl` con blur | **Topbar flush a sangre** dividida por celdas hairline `1px` |
| **Composición Hero** | Foto oscura full-bleed + partículas canvas | **Split asimétrico 2 columnas**: editorial + KPIs a la izquierda; foto high-key + dossier flotante a la derecha |
| **Sección de Sectores** | Marquee horizontal infinito | **Diagrama Scrollytelling de 3 Eslabones** (Origen → Hub VN → Planta) |
| **Sección de Servicios** | Track horizontal scroll-jacked (`SERVICIO // 01`) | **Bento Grid 2×2 con `subgrid` + tira técnica de repuestos** |
| **Contacto Urgente** | Botón verde flotante WhatsApp + formulario oscuro | **Mesa RFQ de Parada de Planta integrada** con selector de prioridad radio |
| **Footer** | Watermark gigante `VENCATALYST` | **Cierre corporativo suizo 4 columnas** en Deep Navy sin watermark |
