# institutomexcolusa.com

Sitio web del Instituto Mex-Col-USA (formación en medicina estética en México, Colombia y USA).

- **Stack:** Next.js 15 + Firebase (Auth, Firestore, Storage)
- **Hosting:** Vercel — despliegue automático al hacer push a `main`
- **Idiomas:** ES/EN (`src/lib/i18n/`)
- **Admin:** `/admin` (cupones, blog, newsletter, diagnósticos)

## Desarrollo

```bash
npm ci
npm run dev   # http://localhost:9002
```

Variables de entorno: ver `env.example`.

## Carpeta `originales/`

Imágenes originales (PNG/JPG) que no usa la web pero se conservan para otros usos. No se despliegan.
