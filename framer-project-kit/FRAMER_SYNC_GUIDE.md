# Guía de Sincronización con Framer (`Dynamic-Baguette`)

Durante la ejecución de este proyecto, el servidor MCP oficial de Framer devolvió un error de sesión OAuth al intentar abrir el proyecto `https://framer.com/projects/Dynamic-Baguette--yIfGevgGYiKwmpuut4KL-cK1rw`:

```text
Post "https://mcp.framer.com/mcp": oauth2: "invalid_request" "Invalid request parameters"
```

## ¿Cómo se resolvió para producción en cPanel?
- Se integró el motor oficial de Framer Motion (`motion/react` v12) directamente dentro de **Astro 5 SSG + React 19**, obteniendo todas las animaciones con física de resorte, `layoutId`, `useScroll`, `useSpring`, `AnimatePresence` y `View Transitions` con exportación estática lista para **cPanel** (`dist/` y `vn-trading-cpanel-ready.zip`).

## Cómo llevar el componente a tu proyecto Framer cuando desees editar en el lienzo
1. **Reconectar el MCP de Framer (opcional):** En Antigravity -> *Plugins / MCP Manager*, reautentica el conector **Framer** y solicita *"Sincroniza `framer-project-kit/VNTradingFramerPage.tsx` y las imágenes de `assets/images/` en mi proyecto Framer Dynamic-Baguette"*.
2. **Importación manual instantánea en Framer:**
   - Abre `https://framer.com/projects/Dynamic-Baguette--yIfGevgGYiKwmpuut4KL-cK1rw`.
   - Ve a **Assets → Code → New Code File**, pega el contenido de `framer-project-kit/VNTradingFramerPage.tsx` y arrástralo al lienzo.
   - Sube `assets/images/hero-logistics-hub.png` y `assets/images/precision-spare-parts.png` como imágenes nativas en el proyecto.
