# Spec 03 — Coreografía de Animaciones e Interacciones (`motion` + `View Transitions`)

> **Filosofía Motion (Awwwards Corporate Precision):** Las animaciones deben sentirse mecánicamente exactas, calibradas y fluidas — como un sistema logístico sincronizado — nunca juguetonas ni excesivas. Cada animación corre exclusivamente en el **hilo compositor** (`transform`, `translate`, `scale`, `opacity`, `clip-path`).

---

## 1. Tabla Maestra de Coreografía

| ID | Elemento / Escena | Mecanismo Primario (CSS Moderno) | Propiedades Animadas | Duración / Curva o Timeline | Fallback (`@supports not` / JS) |
|---|---|---|---|---|---|
| **M1** | **Scroll Progress Hairline** (`#scroll-progress`) | `animation-timeline: scroll(block root)` | `transform: scaleX(0 -> 1)` (`transform-origin: 0 50%`) | `auto linear` (0%–100% scroll) | **Decorativo / Progresivo** o listener `scroll` pasivo con `rAF` |
| **M2** | **Shrinking Architectural Topbar** (`header`) | `animation-timeline: scroll(block root)` + `scroll-padding-top` | `padding-block`, `box-shadow`, fondo sutil (`transform`/`opacity` de sombra) | `animation-range: 0px 120px` | Listener `scroll` pasivo si `!CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')` |
| **M3** | **Hero Entrance Stagger** (Above-the-fold) | CSS `@keyframes` con `animation-delay` escalonado (`0ms`, `80ms`, `160ms`, `240ms`) | `opacity: 0 -> 1`, `translate: 0 18px -> 0` | `550ms cubic-bezier(0.22, 1, 0.36, 1)` | En `prefers-reduced-motion: reduce`, estado final visible inmediato (`opacity: 1; translate: none`) |
| **M4** | **Hero Viewport Aperture Reveal** | `clip-path: inset(...)` + `scale: 1.04 -> 1` | `clip-path`, `scale` | `700ms cubic-bezier(0.22, 1, 0.36, 1)` | Estado final sin recorte si `prefers-reduced-motion: reduce` |
| **M5** | **3-Stage Supply Chain Scrollytelling** | `view-timeline: --stage-N block` + `timeline-scope: --stage-1, --stage-2, --stage-3` en contenedor padre | `opacity`, `translate`, resaltado progresivo de nodos y conectores SVG | `animation-range: entry 20% cover 45%` | `IntersectionObserver` con `threshold` gradual (`0..1` cada `0.02`) verificando `CSS.supports` y `prefers-reduced-motion` (**NUNCA** `scroll-timeline-polyfill`) |
| **M6** | **Bento & Values Architectural Reveal** | `animation-timeline: view(block)` + `animation-range: entry 0% entry 85%` | `opacity: 0.25 -> 1`, `translate: 0 20px -> 0` | `auto linear backwards` | `IntersectionObserver` reveal ligero de entrada única |
| **M7** | **Mobile Navigation Top-Layer `<dialog>`** | `@starting-style` + `transition-behavior: allow-discrete` + `overlay` + `&::backdrop` | `opacity`, `translate: 100% -> 0`, `display`, `overlay` | `300ms ease-out` | Probe `canTransitionDisplay()` + atributo `[data-closing]` + `getAnimations({ subtree: true })` para Firefox (bug 1882408) |
| **M8** | **Switch Instantáneo Bilingüe (`ES ⇄ EN`)** | `document.startViewTransition(() => swapLanguage())` | `view-transition-name` en `hero-title`, `hero-lead`, `section-headings` + cross-fade limpio | `280ms cubic-bezier(0.22, 1, 0.36, 1)` | Actualización síncrona del DOM si `!document.startViewTransition`; limpiar nombres temporales en `transition.finished.finally()` y mantener foco |

---

## 2. Reglas Críticas de Implementación Motion (`modern-web-guidance`)

1. **Orden Obligatorio de Propiedades Scroll-Driven:**
   - Declarar siempre `animation-timeline` y `animation-range` **DESPUÉS** del shorthand `animation`, nunca antes (el shorthand resetea ambas propiedades a `auto`/`normal`).
   - El `@supports` para scroll-driven DEBE verificar ambas:
     `@supports ((animation-timeline: view()) and (animation-range: entry))` o `@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%))`.
2. **Prohibido `scroll-timeline-polyfill`:** Tiene fallos conocidos e incompletitud. Usar `IntersectionObserver` nativo (para `view()`) o scroll listener pasivo (para `scroll()`).
3. **Top-Layer `<dialog>` y `@starting-style`:**
   - Declarar `transition-behavior: allow-discrete;` como declaración separada **después** de `transition` o `transition-property`.
   - Incluir `overlay` en la lista de propiedades transicionadas para evitar recorte prematuro al salir del top layer.
   - Colocar `@starting-style` dentro/después del selector abierto (`dialog[open]`) para respetar la cascada.
   - En `[data-closing]` fallback: evaluar `canTransitionDisplay()` de forma perezosa (después de existir `document.body`), y interceptar el evento `cancel` (`Esc`) para cerrar con animación.
4. **Clipeo y Anillos de Foco (`clip-path`):**
   - `clip-path` y `mask-image` recortan el `outline` de `:focus-visible`. Por ello, todo contenedor interactivo con `clip-path` animado debe dibujar su indicador de foco en un elemento padre no recortado.
5. **View Transitions (`same-document-transitions`):**
   - Nunca asignar el mismo `view-transition-name` a más de un elemento visible simultáneamente.
   - En textos que cambian de longitud (`ES` vs `EN`), usar `width: fit-content` o `::view-transition-old/new` con `height: 100%` para evitar estiramiento de relación de aspecto.
   - **Routing obligatorio de foco:** las View Transitions no gestionan el foco programático; tras cambiar vista/estado o cerrar el drawer, restaurar foco al trigger o encabezado destino (`tabindex="-1"`).
6. **Reduced Motion (`prefers-reduced-motion`) Seguro:**
   - **PROHIBIDO** aplicar `* { animation-duration: 0.01ms !important; }`.
   - Usar `@media (prefers-reduced-motion: no-preference)` para movimiento espacial opt-in (`translate`, `scale`, scroll-driven) y `@media (prefers-reduced-motion: reduce)` caso por caso para acortar fades (`0.1s`) o eliminar desplazamiento manteniendo `opacity: 1` y visibilidad total.
   - Si el código JS espera `transitionend` / `animationend` para ocultar/remover nodos, continuar inmediatamente cuando `element.getAnimations().length === 0`.
7. **Sin Flashings:** Cumplir WCAG 2.3.1 (< 3 destellos por segundo en cualquier modo).
