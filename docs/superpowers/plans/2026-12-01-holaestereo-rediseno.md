# Hola Estereo: nuevo sitio estilo patriciafaure.com. Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio Next.js para Hola Estereo con el diseño y las animaciones de patriciafaure.com, con las 771 noticias, medios, categorías y páginas migrados de WordPress a PostgreSQL, subido a `StevenJocz/holaestereo`.

**Architecture:** Proyecto nuevo en `C:\Users\Usuario\Documents\Desarrollo\StereoFace\holaestereo` (ya clonado del repo; solo trae un `README.md`). Un script `migrate:wp` lee la API REST de WordPress, descarga medios a `public/media/` y escribe en PostgreSQL con Drizzle. Next.js (App Router, componentes de servidor) lee solo de PostgreSQL. La capa visual usa CSS propio, GSAP y Lenis.

**Tech Stack:** Next.js 16.4.6, React 19.3.0, TypeScript, Drizzle ORM + `pg` (PGlite en desarrollo y pruebas), GSAP, Lenis, sanitize-html, Vitest. Node 24 (hay `engines >=22`). No hay Docker en esta máquina.

**Spec:** `docs/superpowers/specs/2026-12-01-holaestereo-rediseno-design.md` (la Tarea 1 lo copia al repo; el original está en el scratchpad de la sesión, junto a este plan).

## Global Constraints

- Next.js `16.4.6` y React `19.3.0`, iguales a `stereoface`. Antes de escribir código de Next, leer `node_modules/next/dist/docs/` del proyecto nuevo (esta versión tiene cambios incompatibles con lo conocido).
- PostgreSQL es la única fuente de contenido. Sin llamadas a WordPress en tiempo de ejecución del sitio.
- Sin `DATABASE_URL` se usa PGlite en `.data/pglite`; en producción sin `DATABASE_URL` se lanza error (mismo patrón que `stereoface/src/lib/db/index.ts`).
- URLs de noticias: `/{categoria}/{slug}/`, como en WordPress.
- Fuentes: **Anton** (sustituye a Druk Condensed, de pago) y **Special Elite**, ambas por `next/font/google`.
- Paleta: amarillo de fondo, rojo y negro; valores exactos medidos en patriciafaure.com (Tarea 5).
- No copiar código, fuentes de pago ni fotos de patriciafaure.com. Se mide y se reescribe.
- Datos de contacto: `ventas1@holaestereo.com`, WhatsApp `3206127633`, dirección `Calle 9 12-03 Segundo Piso, Barrio Barranca 2, Santa Fe de Antioquia`.
- Reproductor "En vivo": URL desde `STREAM_URL`; si falta, el botón muestra "Pronto" y no reproduce.
- Respeta `prefers-reduced-motion`: sin marquesinas ni revelados animados.
- Commits en español, estilo `feat(area): descripción`. Cada commit termina con la línea `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- No hacer `git push` hasta la Tarea 9 y solo con la confirmación del usuario.

## Review Focus

Entradas que el spec no cubre y que más probablemente rompen algo. Cada una tiene su prueba en la tarea indicada.

1. Títulos de WordPress con entidades HTML (`&#8211;`, `&amp;`): deben verse como texto normal. (Tarea 3)
2. Entradas de la categoría Videos con `<iframe>` de YouTube: se conservan; cualquier `<script>` se elimina. (Tarea 4)
3. Re-ejecutar `migrate:wp` no duplica filas ni descarga de nuevo lo ya bajado. (Tarea 3)
4. Un medio que da 404 no detiene la migración; se informa al final y la entrada se guarda sin esa imagen. (Tarea 3)
5. `/noticias?page=999`, `?page=0`, `?page=abc` y una categoría inexistente: 404 o página 1, nunca error 500. (Tarea 8)
6. Noticia sin imagen destacada: la tarjeta muestra un bloque de color con el logo, no un hueco. (Tarea 6)
7. Categoría `uncategorized` (27 entradas): no sale en el menú ni en el mapa de categorías, pero sus entradas abren por su URL. (Tarea 8)

## Orden de ejecución (cambio pedido por el usuario)

El usuario quiere **ver primero el diseño** y migrar después. Orden: **Fase 1 = Tareas 1, 6 y 7** (proyecto base, sistema visual y portada) con contenido de muestra en `src/lib/sample-content.ts`. Se detiene al terminar la Tarea 7 para que el usuario vea la portada. **Fase 2 = Tareas 2, 3, 4, 5, 8 y 9**, y entonces la portada pasa de los datos de muestra a PostgreSQL. La Tarea 4 y la 7 comparten el tipo `PostCard` de `src/lib/types.ts`, que crea la Tarea 6.

## Estructura de archivos

```
holaestereo/
  docs/superpowers/{specs,plans}/      copias de spec y plan
  docs/reference-notes.md              medidas tomadas de patriciafaure.com
  drizzle.config.ts  vitest.config.ts  next.config.ts  .env.example
  scripts/migrate-wp.ts                CLI: npm run migrate:wp
  src/db/schema.ts                     tablas Drizzle
  src/lib/db/index.ts                  createDb, migrateDb, getDb
  src/lib/wp/{types,map,media,client,import}.ts   migración (map = funciones puras)
  src/lib/content.ts                   consultas de lectura para el sitio
  src/lib/sanitize.ts                  limpia el HTML de las entradas
  src/app/layout.tsx  globals.css  tokens.css
  src/app/page.tsx                     portada
  src/app/noticias/page.tsx
  src/app/[slug]/page.tsx              categoría o página CMS
  src/app/[slug]/[post]/page.tsx       detalle de noticia
  src/app/not-found.tsx
  src/ui/{SmoothScroll,Marquee,SplitReveal,Header,AnnouncementBar,Footer,LivePlayer,PostCard,SectionTitle}.tsx
  src/ui/home/{Hero,Collections,Backstage,WordsHighlight,About,LatestNews,ContactCta}.tsx
  tests/                               pruebas Vitest
  public/media/                        medios descargados (no se commitea)
```

---

### Task 1: Proyecto base en el repo clonado

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.ts`, `.gitignore`, `.env.example`, `src/app/layout.tsx`, `src/app/page.tsx`, `tests/smoke.test.ts`
- Create: `docs/superpowers/specs/2026-12-01-holaestereo-rediseno-design.md`, `docs/superpowers/plans/2026-12-01-holaestereo-rediseno.md` (copias desde el scratchpad de la sesión: `C:\Users\Usuario\AppData\Local\Temp\claude\b559622e4b59ab29\3718d314-2dbd-4e3e-884d-64aa597b4b73\scratchpad\`)
- Modify: `README.md` (qué es, comandos, variables de entorno)

**Interfaces:**
- Produces: alias `@/*` → `src/*`; scripts `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `db:generate`, `migrate:wp`; `.gitignore` con `.data/`, `public/media/`, `.next/`, `node_modules/`, `.env*` (menos `.env.example`).

- [ ] **Step 1: Leer la guía de Next.** Abrir `node_modules/next/dist/docs/` del proyecto (tras instalar) y confirmar convenciones de App Router, `next/font`, metadata y rutas dinámicas para 16.4.6. Anotar diferencias en el README si algo cambia lo que el plan asume.
- [ ] **Step 2: Escribir la prueba de humo `tests/smoke.test.ts`:** `expect(1 + 1).toBe(2)` para validar que Vitest corre con el alias `@`.
- [ ] **Step 3: Crear el proyecto** con `package.json` (dependencias de la sección Tech Stack, `drizzle-kit`, `tsx`, `@types/*` iguales a `stereoface`), `tsconfig`, `next.config.ts`, ESLint, Vitest, y un `layout.tsx` y `page.tsx` mínimos con `<html lang="es">`.
- [ ] **Step 4: Verificar.** Run: `npm install && npm run lint && npm run typecheck && npm test && npm run build`. Expected: todo termina con código 0.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "feat: proyecto Next.js base con documentación del diseño"`.

---

### Task 2: Esquema PostgreSQL y cliente de base de datos

**Files:**
- Create: `src/db/schema.ts`, `src/lib/db/index.ts`, `drizzle.config.ts`, `drizzle/` (migración generada), `tests/helpers.ts`, `tests/db.test.ts`

**Interfaces:**
- Produces:
  - `categories(id serial PK, wpId integer unique, slug text unique not null, name text not null)`
  - `media(id serial PK, wpId integer unique, path text unique not null, sourceUrl text not null, alt text not null default '', mimeType text)`
  - `posts(id serial PK, wpId integer unique, slug text not null, title text not null, excerpt text not null default '', contentHtml text not null, publishedAt timestamptz not null, linkPath text unique not null, categoryId integer references categories, featuredMediaId integer references media null)`
  - `pages(id serial PK, wpId integer unique, slug text unique not null, title text not null, contentHtml text not null)`
  - `createDb(options?: { url?: string; pgliteDir?: string | null }): Promise<DbHandle>`, `migrateDb(handle: DbHandle): Promise<void>`, `getDb(): Promise<Db>`; tipos `Db`, `DbHandle` como en `stereoface/src/lib/db/index.ts`.
  - `tests/helpers.ts`: `makeDb(): Promise<DbHandle>` (PGlite en memoria ya migrada).

- [ ] **Step 1: Prueba que falla** en `tests/db.test.ts`: con `makeDb()`, insertar una categoría `{slug:"judiciales", name:"Judiciales"}` y una entrada ligada; leer de vuelta y comprobar `slug`, `linkPath` y que insertar un segundo `linkPath` igual lanza error de unicidad.
- [ ] **Step 2: Run.** `npm test -- db` → FAIL (módulos no existen).
- [ ] **Step 3: Implementar** `schema.ts`, `lib/db/index.ts` (portar el patrón de `stereoface`, copiando su lógica de elección pg/PGlite y el error en producción sin `DATABASE_URL`) y `drizzle.config.ts` (`dialect: "postgresql"`). Generar la migración: `npm run db:generate`.
- [ ] **Step 4: Run.** `npm test -- db` → PASS.
- [ ] **Step 5: Commit.** `feat(db): esquema de noticias, categorías, medios y páginas`.

---

### Task 3: Importador de WordPress (lógica y pruebas)

**Files:**
- Create: `src/lib/wp/types.ts`, `src/lib/wp/map.ts`, `src/lib/wp/media.ts`, `src/lib/wp/client.ts`, `src/lib/wp/import.ts`, `tests/wp-map.test.ts`, `tests/wp-import.test.ts`, `tests/fixtures/wp-posts.json`, `tests/fixtures/wp-categories.json`

**Interfaces:**
- Consumes: tablas de la Tarea 2, `Db`.
- Produces:
  - `decodeEntities(s: string): string` en `map.ts`.
  - `mapPost(wp: WpPost): { wpId; slug; title; excerpt; contentHtml; publishedAt: Date; linkPath: string; categoryWpId: number; featuredMediaWpId: number | null }`. `title` y `excerpt` sin entidades ni etiquetas; `linkPath` es la ruta de `wp.link` (p. ej. `/judiciales/mi-slug/`).
  - `rewriteMediaUrls(html: string): { html: string; urls: string[] }` en `media.ts`: reemplaza cada `https://www.holaestereo.com/wp-content/uploads/AAAA/MM/f.ext` (también dentro de `srcset`) por `/media/AAAA/MM/f.ext` y devuelve las URLs originales únicas.
  - `createWpClient(baseUrl: string, fetchImpl?: typeof fetch): { fetchAll<T>(endpoint: "posts" | "categories" | "media" | "pages"): Promise<T[]> }` que recorre `per_page=100` hasta `X-WP-TotalPages`.
  - `importAll(db: Db, deps: { client: WpClient; download: (url: string, dest: string) => Promise<boolean>; mediaDir: string }): Promise<{ posts: number; categories: number; media: number; pages: number; failedMedia: string[] }>`. Idempotente (upsert por `wpId`; omite descargas si el archivo ya existe).

- [ ] **Step 1: Pruebas que fallan en `tests/wp-map.test.ts`:** (a) `mapPost` sobre un título `"Medell&#237;n &#8211; hoy &amp; ma&#241;ana"` devuelve `"Medellín – hoy & mañana"`; (b) `linkPath` de `https://www.holaestereo.com/judiciales/x/` es `/judiciales/x/`; (c) `rewriteMediaUrls` convierte un `<img src>` y un `srcset` con dos tamaños y devuelve 2 URLs únicas, sin tocar URLs que no son de `wp-content/uploads`.
- [ ] **Step 2: Pruebas que fallan en `tests/wp-import.test.ts`,** con `makeDb()`, cliente falso sobre los fixtures y `download` falso: (a) tras `importAll`, el conteo de filas coincide con los fixtures; (b) ejecutar `importAll` dos veces deja los mismos conteos; (c) si `download` devuelve `false` para una URL, `importAll` termina, la entrada existe, la URL aparece en `failedMedia`.
- [ ] **Step 3: Run.** `npm test -- wp-` → FAIL.
- [ ] **Step 4: Implementar** los módulos con las firmas de Interfaces. El orden de `importAll`: categorías, medios (de la colección `media` más las URLs halladas en el HTML), entradas, páginas. Los fixtures son 3 entradas reales recortadas (una con iframe de YouTube) y 2 categorías.
- [ ] **Step 5: Run.** `npm test -- wp-` → PASS.
- [ ] **Step 6: Commit.** `feat(migracion): importador de WordPress a PostgreSQL`.

---

### Task 4: Consultas de contenido y limpieza de HTML

**Files:**
- Create: `src/lib/content.ts`, `src/lib/sanitize.ts`, `tests/content.test.ts`, `tests/sanitize.test.ts`

**Interfaces:**
- Consumes: tablas de la Tarea 2.
- Produces (en `content.ts`; todas reciben `db: Db` primero):
  - `NAV_CATEGORIES = ["judiciales","deportes","entretenimiento","musica","tecnologia"] as const`
  - `PostCard` se importa de `src/lib/types.ts` (Tarea 6) y se reexporta desde `content.ts`.
  - `type PostFull = PostCard & { contentHtml: string }`
  - `listCategories(db): Promise<{ slug: string; name: string; count: number }[]>` (excluye `uncategorized`)
  - `listPosts(db, opts?: { categorySlug?: string; page?: number; pageSize?: number }): Promise<{ items: PostCard[]; total: number; pages: number }>` (más nuevas primero; `pageSize` por defecto 12; `page` menor a 1 se trata como 1)
  - `latestPosts(db, n: number): Promise<PostCard[]>`
  - `getPost(db, categorySlug: string, slug: string): Promise<PostFull | null>` (`contentHtml` ya limpio)
  - `getPage(db, slug: string): Promise<{ title: string; contentHtml: string } | null>`
  - `getCategory(db, slug: string): Promise<{ slug: string; name: string } | null>`
- Produces (en `sanitize.ts`): `sanitizeHtml(html: string): string`. Permite etiquetas de texto, `img`, `a`, `figure` e `iframe` solo de `youtube.com`, `youtube-nocookie.com`, `facebook.com` e `instagram.com`; elimina `script` y atributos `on*`.

- [ ] **Step 1: Pruebas que fallan.** `content.test.ts` con `makeDb()` y 15 entradas sembradas en 2 categorías: `listPosts` página 1 devuelve 12 y `pages === 2`; `page: 0` equivale a 1; `categorySlug` filtra; `getPost` con categoría equivocada devuelve `null`; `listCategories` no incluye `uncategorized`. `sanitize.test.ts`: conserva un iframe de `https://www.youtube.com/embed/abc`, elimina `<script>alert(1)</script>` y `onerror=`, elimina un iframe de otro dominio.
- [ ] **Step 2: Run.** `npm test -- content sanitize` → FAIL.
- [ ] **Step 3: Implementar** ambos módulos (`sanitize-html` para la limpieza).
- [ ] **Step 4: Run.** `npm test -- content sanitize` → PASS.
- [ ] **Step 5: Commit.** `feat(contenido): consultas de lectura y limpieza de HTML`.

---

### Task 5: Ejecutar la migración real

**Files:**
- Create: `scripts/migrate-wp.ts`
- Modify: `package.json` (script `"migrate:wp": "tsx scripts/migrate-wp.ts"`)

**Interfaces:**
- Consumes: `importAll`, `createWpClient`, `createDb`, `migrateDb` (Tareas 2 y 3).
- Produces: comando `npm run migrate:wp [-- --limit-media N]` que migra, aplica migraciones, descarga a `public/media/`, imprime conteos y `failedMedia`.

- [ ] **Step 1: Escribir `scripts/migrate-wp.ts`** que conecte con `createDb()`, aplique `migrateDb`, ejecute `importAll` con `createWpClient("https://www.holaestereo.com/wp-json/wp/v2")`, un `download` basado en `fetch` con reintento simple, y escriba el resumen en consola.
- [ ] **Step 2: Correr una vez.** `npm run migrate:wp`. Expected: `posts: 771`, `categories: 8`, `pages: 5`, `media` cercano a 983 o más (incluye variantes usadas en el HTML), `failedMedia` listado.
- [ ] **Step 3: Verificar a mano** que `public/media/` tiene archivos y que `npm run migrate:wp` otra vez termina con los mismos conteos y sin descargar de nuevo.
- [ ] **Step 4: Commit** solo del script y `package.json` (los datos y `public/media/` están ignorados): `feat(migracion): comando migrate:wp`.

---

### Task 6: Sistema visual y estructura global

**Files:**
- Create: `src/lib/types.ts` (exporta `PostCard`, definido abajo), `docs/reference-notes.md`, `src/app/tokens.css`, `src/ui/{SmoothScroll,Marquee,SplitReveal,Header,AnnouncementBar,Footer,LivePlayer,PostCard,SectionTitle}.tsx`
- Modify: `src/app/layout.tsx`, `src/app/globals.css`

**Interfaces:**
- Produces:
  - `<SmoothScroll>{children}</SmoothScroll>` (cliente; Lenis; desactivado con `prefers-reduced-motion`).
  - `<Marquee items: string[]; speed?: number; reverse?: boolean; className?: string />`: texto repetido que se desplaza sin fin.
  - `<SplitReveal text: string; as?: "h1" | "h2"; className?: string />`: cada letra entra con GSAP al montarse o al entrar en vista.
  - `<LivePlayer streamUrl?: string />`: botón fijo "En vivo"; sin `streamUrl` muestra "Pronto" y queda deshabilitado.
  - `type PostCard = { title: string; slug: string; linkPath: string; categorySlug: string; categoryName: string; excerpt: string; publishedAt: Date; imagePath: string | null }` en `src/lib/types.ts`.
  - `<PostCard post: PostCard />`; sin `imagePath` muestra bloque de color con el logo.
  - Variables CSS en `tokens.css`: `--yellow`, `--red`, `--black`, `--white`, `--font-display`, `--font-mono`.

- [ ] **Step 1: Medir la referencia.** Abrir `https://patriciafaure.com/` en el navegador integrado a 1440 px y a 375 px. Con el inspector y `javascript_tool`, anotar en `docs/reference-notes.md`: colores exactos (amarillo, rojo, negro), tamaños y `line-height` del título gigante, de los títulos de lista y del menú, alturas de las bandas, velocidad de las marquesinas (px/s), duración y `ease` del revelado por letra, comportamiento del menú al hacer scroll, estados hover. Capturar una pantalla por sección como referencia para comparar.
- [ ] **Step 2: Escribir una prueba para `LivePlayer`** (Vitest + `react-dom/server`): `renderToString(<LivePlayer />)` contiene "Pronto"; con `streamUrl="https://x/s"` contiene "En vivo". Segunda prueba, `post-card.test.ts`: `renderToString(<PostCard post={{...base, imagePath: null}} />)` contiene `data-placeholder="true"` y ninguna etiqueta `<img`; con `imagePath: "/media/2026/10/a.png"` contiene `<img` con ese `src`.
- [ ] **Step 3: Run.** `npm test -- live-player post-card` → FAIL; implementar; → PASS.
- [ ] **Step 4: Implementar** tokens, fuentes con `next/font/google` (Anton, Special Elite), `AnnouncementBar` ("Alegre y Popular · 106.7 FM"), `Header` (logo Hola; menú: Noticias, Galerías, Videos / Programación, Quiénes somos, Contacto; `LivePlayer` fijo), `Footer`, y el resto de componentes de Interfaces, usando las medidas de `reference-notes.md`. El logo sale de `https://www.holaestereo.com/wp-content/uploads/2019/01/logo-web-min-4.png` descargado a `public/brand/logo.png`.
- [ ] **Step 5: Verificar** con `npm run dev` en el navegador integrado: cabecera y pie visibles, marquesina en movimiento, scroll suave, y sin movimiento con `prefers-reduced-motion`.
- [ ] **Step 6: Commit.** `feat(ui): sistema visual, cabecera, pie, marquesinas y scroll suave`.

---

### Task 7: Portada

**Files:**
- Create: `src/lib/sample-content.ts`, `src/ui/home/{Hero,Collections,Backstage,WordsHighlight,About,LatestNews,ContactCta}.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Produces (en `sample-content.ts`, solo para la Fase 1; la Fase 2 lo reemplaza por `content.ts`): `SAMPLE_CATEGORIES: { slug: string; name: string }[]` (las 5 de `NAV_CATEGORIES`), `SAMPLE_POSTS: PostCard[]` (6 noticias con títulos reales tomados de `https://www.holaestereo.com/wp-json/wp/v2/posts?per_page=6`; `imagePath` es la URL remota de la imagen destacada, solo en la muestra), `SAMPLE_ABOUT: string` (texto de `https://www.holaestereo.com/quienes-somos/`).
- Consumes: `PostCard` de `src/lib/types.ts` y los componentes de la Tarea 6. La portada lee de `sample-content.ts`, no de la base de datos.
- Produces: portada con, en este orden: Hero "HOLA ESTEREO" + "106.7 FM" (revelado por letra), dos marquesinas ("ALEGRE Y POPULAR", "106.7 FM · SANTA FE DE ANTIOQUIA"), Collections (las 5 categorías de `NAV_CATEGORIES` numeradas 01–05, cada título enlaza a `/{slug}` y reacciona al hover como en la referencia; botón circular rojo "Todas las noticias" → `/noticias`), Backstage (Galerías y Videos), WordsHighlight, About (texto de `quienes-somos`), LatestNews (6 tarjetas), ContactCta ("¿Quieres pautar con nosotros?" con enlace `https://wa.me/573206127633` y `mailto:ventas1@holaestereo.com`).

- [ ] **Step 1: Comparar con la referencia.** Abrir ambas portadas lado a lado (1440 px y 375 px); anotar en `docs/reference-notes.md` cualquier diferencia de espaciado o ritmo de scroll por sección.
- [ ] **Step 2: Implementar cada sección** con las medidas de `reference-notes.md`. Los datos salen de `sample-content.ts` en `page.tsx`; la Tarea 7 no toca la base de datos.
- [ ] **Step 3: Verificar visualmente** con capturas a 1440 px y 375 px junto a las de referencia; corregir diferencias de colores, tamaños y movimiento hasta que coincidan. Sin scroll horizontal en 375 px. Consola del navegador sin errores.
- [ ] **Step 4: Run.** `npm run lint && npm run typecheck && npm run build` → código 0.
- [ ] **Step 5: Commit.** `feat(portada): portada con las secciones del diseño de referencia`.

---

### Task 8: Páginas internas

**Files:**
- Create: `src/app/noticias/page.tsx`, `src/app/[slug]/page.tsx`, `src/app/[slug]/[post]/page.tsx`, `src/app/not-found.tsx`, `src/ui/Pagination.tsx`, `tests/routes.test.ts`
- Modify: `src/lib/content.ts` (agregar `parsePage(raw: string | undefined): number`)

**Interfaces:**
- Consumes: todo `content.ts`, `PostCard`, `SectionTitle`.
- Produces:
  - `parsePage(raw?: string): number`: entero ≥ 1; `"0"`, `"-3"`, `"abc"`, `undefined` → 1.
  - `/noticias` (todas, paginadas); `/[slug]` resuelve primero categoría (`galerias` y `videos` usan grilla grande) y después página CMS (`programacion`, `quienes-somos`, `contacto`, `politica-de-privacidad`); si no hay ninguna, 404. `/[slug]/[post]` muestra la noticia con `generateMetadata` (título, descripción, imagen Open Graph).

- [ ] **Step 1: Pruebas que fallan en `tests/routes.test.ts`:** `parsePage` para `"2"`→2, `"0"`→1, `"abc"`→1, `undefined`→1, `"999999999999"`→ entero válido; y con `makeDb()`, `listPosts({page: 999})` devuelve `items: []` (la página debe responder 404 al ver `items` vacío con `page > 1`).
- [ ] **Step 2: Run.** `npm test -- routes` → FAIL; implementar `parsePage` → PASS.
- [ ] **Step 3: Implementar** las rutas: `notFound()` cuando `items` está vacío y `page > 1`, cuando la categoría o la entrada no existe, o la página CMS no existe. Las entradas de `uncategorized` abren por su URL y no salen en listados de menú.
- [ ] **Step 4: Verificar con la base real migrada** en el navegador integrado: `/noticias`, `/judiciales`, `/galerias`, `/videos` (un iframe de YouTube se ve), una noticia, `/programacion`, `/quienes-somos`, `/contacto`, `/politica-de-privacidad`, `/noticias?page=999` (404), `/no-existe` (404), una noticia de `uncategorized`.
- [ ] **Step 5: Run.** `npm run lint && npm run typecheck && npm test && npm run build` → código 0.
- [ ] **Step 6: Commit.** `feat(sitio): noticias, categorías, galerías, videos y páginas`.

---

### Task 9: Revisión final y envío al repo

**Files:**
- Modify: `README.md` (pasos: instalar, `DATABASE_URL`, `npm run migrate:wp`, `STREAM_URL`, despliegue)

- [ ] **Step 1: Verificación completa.** Run: `npm run lint && npm run typecheck && npm test && npm run build`. Expected: todo con código 0. Revisar `git status`: no hay `.env`, `.data/` ni `public/media/` por commitear.
- [ ] **Step 2: Revisión visual final** de portada y una noticia a 1440 px y 375 px contra la referencia; anotar diferencias pendientes en `docs/reference-notes.md`.
- [ ] **Step 3: Pedir confirmación al usuario** para subir: `git push origin main` hacia `https://github.com/StevenJocz/holaestereo`. Decirle que `public/media/` y la base no van en el repo y que el despliegue necesita PostgreSQL y correr `npm run migrate:wp`.
- [ ] **Step 4: Con el sí del usuario,** ejecutar `git push origin main` y confirmar el resultado con `git ls-remote origin`.
