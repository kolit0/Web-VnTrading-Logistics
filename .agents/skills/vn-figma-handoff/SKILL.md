---
name: vn-figma-handoff
description: >-
  Use this skill at the start of implementing the VN Trading and Logistics, LLC landing page to extract tokens, styles, assets, and design specs from Figma (4XvqtHe0gqASQnjvYSbtZc) or seamlessly fall back to the local verified specs and assets when Figma MCP is rate-limited.
---

# VN Trading & Logistics — Handoff Figma → Código

## Objetivo
Garantizar paridad 1:1 entre los tokens/activos de Figma (`4XvqtHe0gqASQnjvYSbtZc`) y el código fuente de producción, sin dependencias en URLs temporales de Figma.

## Paso 1: Verificar Disponibilidad de Figma MCP (con Fallback Automático)
1. Si necesitas inspeccionar frames visuales actualizados en Figma, carga primero `/figma-design-to-code` y `/figma-implement-motion` antes de llamar `get_design_context` o `get_motion_context`.
2. **Si Figma MCP devuelve límite de cuota Starter (`mcp_rate_limit_paywall`):** NO te bloquees ni reintentes en bucle. Las especificaciones locales ya contienen el 100% de las variables (`VariableID:1:5`..`1:60`), estilos tipográficos, elevaciones, copy bilingüe y wireframes pixel-exactos:
   - Tokens y colores: `specs/01-BRAND-AND-DESIGN-SYSTEM.md`
   - Copy y SEO: `specs/02-CONTENT-AND-BILINGUAL-COPY.md`
   - Animaciones: `specs/03-MOTION-AND-INTERACTION-SPEC.md`
   - Arquitectura y Wireframes: `specs/05-WIREFRAME-AND-LAYOUT-BLUEPRINT.md`

## Paso 2: Reglas Obligatorias de Activos Locales
1. **Imágenes ya descargadas en local:**
   - `assets/images/hero-logistics-hub.png` (`1280×1024`)
   - `assets/images/precision-spare-parts.png` (`1280×960`)
   - `assets/brand/vn-logo-reference.jpg` (referencia del logotipo)
2. **Prohibido** dejar URLs `/api/mcp/asset/...` en el código fuente. Importar desde `src/assets/` procesando `.avif` y `.webp` responsivos en build.
3. **Logotipo Vectorial:** Reconstruir `BrandLogo.astro` como SVG inline limpio usando exactamente el emblema orbital de `vn-logo-reference.jpg` y manteniendo atributos `width` y `height` explícitos en el `<svg>` raíz (sin forzar `100% × 100%` global).

## Paso 3: Mapeo 1:1 de Tokens
Mapear todas las variables de `Primitives`, `Semantic` y `Layout` definidas en `specs/01-BRAND-AND-DESIGN-SYSTEM.md` a CSS Custom Properties en `@layer tokens`.
