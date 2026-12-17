# MORPHE Studio — Sitio web

Sitio de **MORPHE Studio** (Chiclayo, Perú), construido con **Vite + React 19 + Tailwind CSS v4**. La página sigue el Producto Acreditable Final de Empresa del Diseño. El manual, la identidad visual y el archivo se pueden consultar en el panel de recursos del estudio.

## Requisitos

- Node.js 20 o superior
- npm

## Desarrollo

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173`).

## Producción

```bash
npm run build     # genera /dist
npm run preview   # prueba local del build
```

## Estructura

```
src/
  data.js            ← TODO el texto, fotos, galería y dossier
  index.css          ← tema de marca, animaciones y utilidades
  hooks.js           ← scroll, reveal, parallax, menú
  App.jsx            ← orden de las secciones
  components/        ← Nav, Hero, Manifesto, Purpose, Identity,
                       Palette, Gallery, Lightbox, Market, Services,
                       Team, Dossier, Footer, UI
public/
  media/             ← imágenes optimizadas (WebP), logos PNG y dossier
  favicon.svg
```

## Dónde editar

- **Textos y datos**: `src/data.js` (`brand`, `manifesto`, `purpose`, `mission`, `palette`, `typography`, `market`, `services`, `team`, `gallery`, `dossier`).
- **Fotos del archivo visual**: reemplaza los archivos en `public/media/` manteniendo los nombres, o cambia las rutas en `src/data.js`.
- **Contacto**: `brand.email` y `brand.socialHandle` en `src/data.js` son datos de demostración. El formulario prepara un borrador en la aplicación de correo del visitante.
- **Alt text**: las descripciones de las fotos se infirieron del manual; revísalas en `images` y `gallery` dentro de `src/data.js`.
- **Metadatos / SEO**: `index.html` (título, descripción, Open Graph).

## Detalles de diseño

- Paleta de marca: Oliva `#192d28`, Piedra `#eee8dc`, Terracota `#ce814d`.
- Tipografías: Bodoni Moda (display), Montserrat (texto), JetBrains Mono (etiquetas).
- Animaciones de aparición en cascada, parallax suave, marquesina, sello rotatorio, lightbox con teclado y foco atrapado.
- Respeta `prefers-reduced-motion` y es navegable por teclado.

## Publicar en Vercel

1. Sube el proyecto a un repositorio de GitHub/GitLab.
2. En Vercel, **Add New → Project** e importa el repositorio.
3. Vercel detecta Vite automáticamente. Si no: **Framework** `Vite`, **Build Command** `npm run build`, **Output Directory** `dist`.
4. Deploy. No se necesitan variables de entorno.

## Créditos

Contenido y dirección de marca: Bill Chávez Briones, Jorge Flores Huertas, Phebe Guerra Vicent y Dani Díaz Preciado.
