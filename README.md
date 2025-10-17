# Sidelink Website

Sitio institucional moderno (Next.js 14 + TailwindCSS + Framer Motion).

## Requisitos
- Node.js 18+

## Comandos
- Desarrollo: `npm run dev`
- Build: `npm run build`
- Producción: `npm run start`

## Branding
- Reemplaza `public/logo-sidelink.svg` y `public/favicon.svg`.
- Puedes añadir `public/logo-sidelink.png` si prefieres PNG (actualiza `components/Logo`).

## Estructura
- `app/`: App Router, `layout.tsx`, `page.tsx` y estilos globales.
- `components/`: UI reutilizable.
- `sections/`: Secciones de la home.
- `public/`: Assets estáticos.

## SEO
- Metadata en `app/layout.tsx`. Actualiza `metadataBase` al dominio real.

## Accesibilidad
- Skip link, semántica y contraste de colores.