# Spec 05 — Blueprint Visual de Wireframes (Desktop 1440px & Mobile 390px)

> Esta especificación sirve como plano arquitectónico exacto para el diseño y ensamblaje de cada sección tanto en código frontend como si se reanuda el lienzo visual en Figma (`4XvqtHe0gqASQnjvYSbtZc`).

---

## 1. Sistema de Retícula Suiza (Grid Geometry)

| Breakpoint | Ancho Marco | Columnas | Margen Lateral | Gutter | Estilo Estructural |
|---|---|---|---|---|---|
| **Desktop** | `1440px` (`max-width: 1360px` contenido) | 12 columnas | `80px` (`40px` en `1024px`) | `24px` | Celdas con bordes `1px solid #D5DFEC` expuestos + marcas `+` |
| **Tablet** | `768px`–`1023px` | 8 columnas | `32px` | `20px` | Bento 2×2 adaptativo vía `@container` |
| **Mobile** | `390px` (fluido hasta `320px`) | 4 columnas | `20px` | `16px` | Flujo vertical limpio, controles `>= 48px`, cero scroll-X |

---

## 2. Diagrama Estructural de Secciones (Desktop `1440px`)

```text
+======================================================================================+
| [01] TOPBAR ARCHITECTURAL (80px -> 64px on scroll, #FFFFFF, border-bottom: 1px)      |
|  [VN Logo Badge] | ● DESPACHO GLOBAL 24/7 | Nav Links (5) | [ES | EN] | [Cotizar ->] |
+======================================================================================+
| [02] HERO SWISS LEDGER (Alabaster #F6F8FB, Grid Asimétrico 54% / 46%)                |
|  +----------------------------------------+  +------------------------------------+  |
|  | [• 00 // PROCURA · BROKERAGE · LOG.]   |  | CORREDOR GLOBAL // OEM -> PLANTA   |  |
|  | H1: El enlace estratégico que blinda   |  | +--------------------------------+ |  |
|  |     tu continuidad operativa.          |  | |   hero-logistics-hub.png       | |  |
|  | Lead copy (2 líneas max 60ch)          |  | |   (High-key port & air cargo)  | |  |
|  | [Iniciar Procura ->] [Explorar ->]     |  | |  +--------------------------+  | |  |
|  | +-----------+ +-----------+ +--------+ |  | |  | FLOATING DOSSIER CARD    |  | |  |
|  | | 100% OEM  | | Aéreo+Mar | | Cero P.| |  | |  | 1.OEM -> 2.Hub -> 3.Plan |  | |  |
|  +----------------------------------------+  +------------------------------------+  |
+======================================================================================+
| [03] QUIÉNES SOMOS & CADENA DE SUMINISTRO (3-Stage Scrollytelling Blueprint)         |
|  Eyebrow [01 // PERFIL COMERCIAL]  |  H2: Optimizamos cada eslabón... + 2 párrafos   |
|  +-----------------------+  ------>  +-----------------------+  ------>  +---------+ |
|  | 01 · ORIGEN GLOBAL    |           | 02 · HUB VN TRADING   |           | 03 PLNT | |
|  +-----------------------+           +-----------------------+           +---------+ |
+======================================================================================+
| [04] NUESTROS SERVICIOS CLAVE (Bento 2x2 subgrid + Tira Técnica Repuestos)           |
|  +-----------------------------------+  +-----------------------------------------+  |
|  | [Icon] SERVICIO // 01             |  | [Icon] SERVICIO // 02                   |  |
|  | Procura y Corretaje Industrial    |  | Suministro de Repuestos y Componentes   |  |
|  | [Tags x3]      [Solicitar ->]     |  | [Tags x3]            [Solicitar ->]     |  |
|  +-----------------------------------+  +-----------------------------------------+  |
|  +-----------------------------------+  +-----------------------------------------+  |
|  | [Icon] SERVICIO // 03             |  | [Icon] SERVICIO // 04                   |  |
|  | Abastecimiento de Materia Prima   |  | Logística Internacional y Consolidación |  |
|  +-----------------------------------+  +-----------------------------------------+  |
|  +--------------------------------------------------------------------------------+  |
|  | [precision-spare-parts.png (42%)] | ESPECIALIDADES: Mec/Eléc/Elec/Hidr/Neum/OE |  |
|  +--------------------------------------------------------------------------------+  |
+======================================================================================+
| [05] MISIÓN Y VISIÓN (Díptico Dual-Plate, gap: 24px)                                 |
|  +-----------------------------------+  +-----------------------------------------+  |
|  | [Top bar 4px Cobalt #154B9C]      |  | [Fondo Full Cobalt #154B9C, texto #FFF] |  |
|  | MISIÓN (Carta Alabastro/Blanca)   |  | VISIÓN (Consolidación en América)       |  |
|  +-----------------------------------+  +-----------------------------------------+  |
+======================================================================================+
| [06] VALORES CORPORATIVOS (Matriz Crosshair 2x2, bordes 1px + esquinas '+')          |
|  +-----------------------------------+--------------------------------------------+  |
|  | SLA // RESPUESTA CRÍTICA       +  | QA // ESPECIFICACIÓN EXACTA             +  |  |
|  | Agilidad y Eficiencia             | Confiabilidad                              |  |
|  +-----------------------------------+--------------------------------------------+  |
|  | ÉTICA // CLARIDAD OPERATIVA    +  | CUSTOM // MULTISECTORIAL                +  |  |
|  | Transparencia                     | Enfoque en Soluciones                      |  |
|  +-----------------------------------+--------------------------------------------+  |
+======================================================================================+
| [07] MESA DE PROCURA Y EMERGENCIAS (Terminal RFQ Split 40% / 60%)                    |
|  +-----------------------------------+  +-----------------------------------------+  |
|  | Eyebrow [05 // MESA DE PROCURA]   |  | <fieldset> Prioridad (4 Choice Cards)   |  |
|  | H2: ¿Parada de planta o urgencia? |  | [Nombre/Cargo*]  [Correo Corporativo*]  |  |
|  | Canales Corporativos (USA/América)|  | [Empresa / Planta e Industria*]         |  |
|  | Cobertura Bilingüe ES / EN        |  | [Especificación / N° Parte OEM*]        |  |
|  |                                   |  | [Enviar Requerimiento (Emerald/Cobalt)] |  |
|  +-----------------------------------+  +-----------------------------------------+  |
+======================================================================================+
| [08] FOOTER CORPORATIVO (Deep Navy #0B1F42, 4 Columnas, SIN watermark gigante)       |
|  [VN Logo Dark] | Servicios Clave | Empresa & Valores | Idioma [ES/EN] & Acceso RFQ  |
|  ----------------------------------------------------------------------------------  |
|  © 2026 VN Trading and Logistics, LLC. Todos los derechos reservados.                |
+======================================================================================+
```

---

## 3. Especificaciones Clave por Sección (Medidas & Activos)

1. **`01_Architectural_Header`:** Altura inicial `80px` (se reduce a `64px` al hacer scroll), `position: sticky; top: 0; z-index: 40;`, fondo `var(--color-bg-surface)`, borde inferior `1px solid var(--color-border-hairline)`. En Mobile (`<= 1023px`): Logo `light-header` compacto izquierda + toggle `[ES|EN]` + botón `<button>` hamburguesa `48×48px` que abre `<dialog>.showModal()`.
2. **`02_Hero_Swiss_Ledger`:** Padding vertical `64px`–`80px`. Imagen Hero `assets/images/hero-logistics-hub.png` (`aspect-ratio: 5 / 4`, `object-fit: cover`, `border-radius: var(--radius-lg)`). Tarjeta Dossier Flotante superpuesta abajo-izquierda con `elevation/floating-dossier`.
3. **`03_About_And_Supply_Corridor`:** Padding `96px` vertical. Los 3 nodos del diagrama horizontal en Desktop (`grid-template-columns: 1fr auto 1fr auto 1fr`) pasan a flujo vertical conectado en Mobile (`< 900px`).
4. **`04_Core_Services_Bento`:** Grid `repeat(2, minmax(0, 1fr))` con `grid-auto-rows` + `subgrid` en cada `<article>` para alinear perfectamente encabezados, párrafos, pills y enlaces inferiores. Tira inferior con `assets/images/precision-spare-parts.png` (`aspect-ratio: 4 / 3`).
5. **`05_Mission_Vision_Charter`:** 2 columnas iguales (`1fr 1fr`, `gap: 24px`). Placa izquierda blanca con barra superior `4px` `#154B9C`; placa derecha fondo `#154B9C` con badge `#38C95E` y texto `#FFFFFF`.
6. **`06_Corporate_Values_Crosshair_Matrix`:** Contenedor con `border: 1px solid var(--color-border-hairline)`, 4 celdas internas con `gap: 1px; background: var(--color-border-hairline)` (efecto línea de plano técnico perfecto) y cruz SVG `+` en la esquina superior derecha de cada celda.
7. **`07_Emergency_Procurement_RFQ_Desk`:** Grid `5fr 7fr` en Desktop, `1fr` en Mobile. Inputs `min-height: 48px` (`52px` en pantallas táctiles `pointer: coarse`), borde `1px solid var(--color-border-control)`.
8. **`08_Corporate_Footer`:** Fondo `#0B1F42`, borde superior `1px solid #132E5E`, texto principal `#FFFFFF`, texto secundario `#E6EFFB`.
