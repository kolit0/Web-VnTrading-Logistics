# Despliegue en cPanel — VN Trading and Logistics, LLC

La aplicación está compilada como un sitio estático ultra-rápido con **Astro 5 + React 19 + Framer Motion (`motion`)**, compatible al **100%** con cualquier hosting compartido o dedicado **cPanel (Apache / LiteSpeed / PHP)**.

## Opción 1 — Subida Directa con el Paquete ZIP (Recomendado)

1. Inicia sesión en tu **cPanel** y abre el **Administrador de Archivos (File Manager)**.
2. Entra en la carpeta raíz de tu dominio (`public_html/` o la carpeta del subdominio correspondiente).
3. Haz clic en **Cargar (Upload)** y sube el archivo `vn-trading-cpanel-ready.zip` ubicado en la raíz de este proyecto.
4. Una vez subido, selecciona `vn-trading-cpanel-ready.zip` y haz clic en **Extraer (Extract)** dentro de `public_html/`.
5. Asegúrate de activar **"Mostrar archivos ocultos (dotfiles)"** en Configuración del Administrador de Archivos para verificar que `.htaccess` quedó extraído en `public_html/.htaccess`.
6. Elimina `vn-trading-cpanel-ready.zip` de `public_html/` tras la extracción.

## Opción 2 — Subida Manual de `dist/` por FTP / SFTP

Sube todo el contenido de la carpeta `dist/` (generada con `npm run build`) directamente a `public_html/`, incluyendo:
- `index.html`
- `.htaccess` (compresión Brotli/Gzip, caché inmutable de fuentes/AVIF/WebP y `bfcache`)
- `_astro/` (bundles JS/CSS minificados e imágenes `.avif` / `.webp`)
- `fonts/` (tipografías locales WOFF2)
- `api/rfq.php` (endpoint receptor del formulario RFQ)
- `favicon.svg`

## Configuración del Correo Receptor en el Formulario RFQ (`api/rfq.php`)

1. Abre `public_html/api/rfq.php` en el editor de cPanel.
2. Localiza la línea:
   ```php
   $recipientEmail = '';
   ```
3. Coloca el correo corporativo destino, por ejemplo:
   ```php
   $recipientEmail = 'procura@tudominio.com';
   ```
4. Guarda los cambios. Cada envío del formulario validará el honeypot antispam, generará un folio único `VN-RFQ-YYYY-XXXX` y enviará la notificación directamente a tu buzón.
