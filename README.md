# Hola Estereo

Sitio web de la emisora Hola Estereo, «Alegre y Popular · 106.7 FM». Es un rediseño del sitio actual en Next.js (App Router, React 19, TypeScript), con estilos en CSS plano (sin Tailwind).

El diseño y el plan de trabajo están en `docs/superpowers/specs/` y `docs/superpowers/plans/`.

## Requisitos

- Node.js 22 o superior.
- PostgreSQL solo en producción: en desarrollo y pruebas se usa PGlite (`.data/pglite`).

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor de desarrollo en http://localhost:3000 |
| `npm run build` | Compila para producción |
| `npm start` | Sirve la compilación de producción |
| `npm run lint` | ESLint |
| `npm run typecheck` | Comprobación de tipos con `tsc` |
| `npm test` | Pruebas con Vitest (alias `@/*` → `src/*`) |

Los comandos de base de datos (`db:generate`) y de migración desde WordPress (`migrate:wp`) se añaden en tareas posteriores.

## Variables de entorno

Copia `.env.example` a `.env.local`.

| Variable | Para qué |
| --- | --- |
| `DATABASE_URL` | PostgreSQL. Sin ella, en desarrollo se usa PGlite; en producción la aplicación falla |
| `STREAM_URL` | Stream de origen del reproductor «En vivo» (Shoutcast/Icecast, http o https). Solo lo usa el servidor, que lo reenvía en `/api/radio/stream`. Si falta, usa `https://server1.intermediacolombia.com:8004/stream`, el de holaestereo.com |

## Notas sobre Next.js 16.4.6

La guía oficial vive en `node_modules/next/dist/docs/` (ver `AGENTS.md`). Comprobado contra ella:

- App Router, `layout.tsx` raíz con `<html>` y `<body>`, `metadata` estática y `next/font/google`: sin cambios respecto a lo que asume el plan.
- `params` de las rutas dinámicas (`/[slug]`, `/[slug]/[post]`) es una `Promise`: se usa con `await params` (o `use(params)` en componentes cliente).
- Cache Components (`cacheComponents` y `partialPrefetching`) viene activado por defecto en las apps nuevas, pero aquí está desactivado. Si se activa, todo acceso a datos en tiempo de petición debe ir en `<Suspense>` o en una función con `"use cache"`.
