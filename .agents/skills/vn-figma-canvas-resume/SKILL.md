---
name: vn-figma-canvas-resume
description: >-
  Use this skill ONLY when the user has upgraded or reset their Figma Starter MCP quota and explicitly asks to finish building the visual component and landing-page frames inside the existing VN Trading & Logistics Figma file (4XvqtHe0gqASQnjvYSbtZc).
---

# VN Trading & Logistics — Reanudación del Lienzo Figma

## Estado Previo Verificado en `fileKey: 4XvqtHe0gqASQnjvYSbtZc`

Ya existen en el archivo (`https://www.figma.com/design/4XvqtHe0gqASQnjvYSbtZc`):
- Página `01 — Landing Page & System` (`0:1`).
- 3 Colecciones de Variables (1 modo `Default` por ser plan Starter — **NUNCA** llamar `addMode`):
  - `Primitives` (`VariableCollectionId:1:2`): `VariableID:1:5`..`VariableID:1:25`
  - `Semantic` (`VariableCollectionId:1:3`): `VariableID:1:26`..`VariableID:1:45`
  - `Layout` (`VariableCollectionId:1:4`): `VariableID:1:46`..`VariableID:1:60`
- 11 Text Styles (`display/hero`..`mono/metric`) + 3 Effect Styles (`elevation/architectural-card`, `elevation/floating-dossier`, `elevation/cta-cobalt`).
- 2 imágenes generadas con Figma AI (`1:75` hero hub, `1:76` spare parts).

## Regla de Corrección Crítica (Bug Detectado en Paso 4)

Al ejecutar `use_figma` para `UI / Button` (`COMPONENT_SET`):
- **NO** llamar `btnSet.addComponentProperty("Label", "TEXT", ...)` sobre el `ComponentSetNode` después de `combineAsVariants` (arrojó `Property "node.addComponentProperty.type" failed validation` en el runtime MCP actual).
- **Solución:** Construir las 4 variantes de botón y enlazar texto directamente en las instancias (`btnInst.findOne(n => n.type === "TEXT").characters = "..."`), o probar `addComponentProperty` únicamente sobre `ComponentNode` individuales (no `ComponentSetNode`).

## Procedimiento Paso a Paso (Secuencial — NUNCA paralelizar `use_figma`)

1. Cargar `/figma-use`, `/figma-generate-design` y `/figma-spec`.
2. Llamar `create_session` sobre `fileKey: "4XvqtHe0gqASQnjvYSbtZc"`.
3. **Llamada 1 (`use_figma`):** Construir `00 — System & Brand Components` (`x = 0, y = 0`) con `Brand / VN Logo` (3 variantes vía SVG orbital + wordmark), `UI / Button` (4 variantes), `UI / Eyebrow Tag`, `UI / KPI Telemetry Block`, `UI / Service Bento Card`, `UI / Value Crosshair Cell` y `UI / Form Input Group`, extrayendo los `imageHash` de `1:75` y `1:76`.
4. **Llamada 2 (`use_figma`):** Construir `Landing Page — Desktop (1440px)` (`x = 1850, y = 0`) siguiendo exactamente `specs/05-WIREFRAME-AND-LAYOUT-BLUEPRINT.md` y `specs/02-CONTENT-AND-BILINGUAL-COPY.md` (con `textAutoResize = "HEIGHT"` + ancho fijo en textos multilínea).
5. **Llamada 3 (`use_figma`):** Construir `Landing Page — Mobile (390px)` (`x = 3500, y = 0`) reutilizando las mismas instancias y hashes, y eliminar los nodos sueltos temporales `1:75` y `1:76` tras transferir los hashes.
6. **Llamada 4 (`use_figma` + `get_screenshot`):** Validar conteos, familias tipográficas (`Space Grotesk`, `Plus Jakarta Sans`, `IBM Plex Mono`), cero textos colapsados (`width > 0`), y crear la Figma Spec embebida en `x = 4150, y = 0` usando `figma.spec.createOnCanvasAsync` (con URLs portables, nunca rutas locales `C:\`).
