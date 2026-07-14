# Sintagma

Sitio estático y activos comerciales para una consultoría especializada en analítica institucional, evaluación y gobernanza de datos.

## Sitio web

Requisitos: Node.js 20+ y pnpm.

```bash
pnpm install
pnpm run dev
pnpm run build
```

La salida publicable se genera en `dist/`. Netlify queda configurado mediante `netlify.toml`, con formulario `contacto`, honeypot y redirección a `/gracias`.

Variables opcionales:

- `SITE_URL`: URL canónica; por defecto `https://sintagma.cl`.
- `PUBLIC_CONTACT_EMAIL`: correo público; por defecto `contacto@sintagma.cl`.

## Contenido y casos

- Servicios, producto y casos: `src/data/content.ts`.
- Datos generales: `src/data/site.ts`.
- Un caso con `authorized: false` conserva el borrador interno, pero la web sustituye automáticamente sus cifras y resultados por un aviso de validación.
- Cambiar a `authorized: true` solo después de verificar evidencia, anonimización y autorización de publicación.

## Despliegue

1. Conectar este repositorio a Netlify.
2. Confirmar comando `pnpm run build` y directorio `dist`.
3. Configurar `SITE_URL` y `PUBLIC_CONTACT_EMAIL`.
4. Vincular el dominio y validar DNS/HTTPS.
5. En Netlify Forms, confirmar la detección de `contacto` y realizar un envío real.
6. Vincular el evento `sintagma_conversion` de `dataLayer` con la herramienta analítica elegida.

## Entregables comerciales

- Documentos: `output/documentos/`.
- Presentación: `output/presentaciones/`.
- CRM y pipeline: `outputs/sintagma/`.

Las plantillas legales, tributarias y de protección de datos requieren validación profesional en Chile antes de su uso contractual.
