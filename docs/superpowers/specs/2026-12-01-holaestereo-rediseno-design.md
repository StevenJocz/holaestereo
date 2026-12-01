# Hola Estereo: nuevo sitio estilo patriciafaure.com

Fecha: 2026-12-01. Estado: borrador para aprobación.

## Intención y por qué

Hola Estereo (emisora 106.7 FM, Santa Fe de Antioquia, "Alegre y Popular") tiene hoy un sitio en WordPress. Se quiere reemplazar por un sitio nuevo con el diseño y las animaciones de patriciafaure.com, pero con el contenido de la emisora. Es una propuesta que se le muestra al cliente y, si la aprueba, reemplaza la web actual.

## Metas

- Que se vea y se mueva como patriciafaure.com: fondo amarillo, banda roja con marquesina, tipografía gigante condensada, textos de máquina de escribir, botón circular rojo, números de lista, revelado de títulos por letra y scroll suave.
- Contenido real de Hola Estereo, migrado desde WordPress a PostgreSQL: 771 noticias, 983 archivos de medios, 8 categorías, 5 páginas.
- El sitio no depende de WordPress después de migrar.
- Código en Next.js, subido al repo `StevenJocz/holaestereo`.

## No metas

- Panel de administración y login. Se decide después; por ahora el sitio solo muestra lo migrado.
- Copiar el código del tema, las fuentes de pago ni las fotos de Patricia Faure.
- Tienda, carrito, cuentas de usuario.
- Mantener sincronizado WordPress con el sitio nuevo después de la migración.

## Anti-metas (fracaso aunque funcione)

- Que se parezca poco a patriciafaure.com. La pauta es "exactamente igual" en diseño y movimiento.
- Que las imágenes sigan apuntando a holaestereo.com.
- Que el sitio sea lento o se rompa en celular.

## Restricciones

- Next.js (versión del `package.json` de `stereoface`: 16.x, con cambios respecto a lo conocido). Antes de escribir código se lee `node_modules/next/dist/docs/` según el `AGENTS.md` de ese proyecto, o se crea el proyecto nuevo con su propia guía equivalente.
- PostgreSQL como única fuente de contenido. Drizzle ORM y driver `pg`, igual que `stereoface`.
- Proyecto nuevo en carpeta propia `holaestereo`, separada de `stereoface`. Remoto: `https://github.com/StevenJocz/holaestereo`.
- Hoy `gh` no está instalado; el push va por `git` con las credenciales del usuario.
- Las URLs de noticias conservan el formato de WordPress (`/{categoria}/{slug}/`) para no perder SEO.

## Aproximaciones consideradas

1. **Next.js + GSAP, con noticias en PostgreSQL (elegida).** Reusa la pila de `stereoface`. Costo: hay que alojar el sitio nuevo aparte.
2. **HTML/CSS/JS estático con contenido copiado una vez.** Más rápido de mostrar, pero no sirve para reemplazar el sitio real. Descartada.
3. **Tema de WordPress propio.** Reemplaza el sitio dentro de su hosting, pero es más lento de hacer y pelea con las animaciones. Descartada.

El usuario eligió Next.js con migración total a PostgreSQL. Después acordó que por ahora no hay panel.

## Diseño

### Mapa de secciones (portada)

| patriciafaure.com | Hola Estereo |
|---|---|
| Barra superior "Welcome into my world" | Barra superior con "Alegre y Popular · 106.7 FM" |
| Logo PF + menú (New arrival, Photographies, Collections / Backstage, Book, Posters, Gifts, About) | Logo Hola + menú (Noticias, Galerías, Videos / Programación, Quiénes somos, Contacto) |
| Iconos Log in / Cart | Botón fijo "En vivo" que abre el reproductor |
| Hero "FINE ART" con revelado por letra | "HOLA ESTEREO" gigante con 106.7 FM |
| Marquesinas "NO IA. NO FAKE BODIES…" y "FREE WOMEN" | Marquesinas "ALEGRE Y POPULAR" y "106.7 FM · SANTA FE DE ANTIOQUIA" |
| Collections (lista numerada 01–09 + botón "All collections") | Noticias: categorías numeradas (Judiciales, Deportes, Entretenimiento, Música, Tecnología) + botón "Todas las noticias" |
| Backstage | Galerías y Videos |
| Book / Preorder | Contacto y pauta (ventas1@holaestereo.com, WhatsApp 3206127633) |
| Words highlight | Frase de la emisora con marquesina |
| About me | Quiénes somos |
| Gifts (grilla de 6 productos con precio) | Últimas 6 noticias (sin precio) |
| Pie "You want my number?" | "¿Quieres pautar con nosotros?" con WhatsApp |

### Páginas internas

Noticias (lista con filtro por categoría y paginación), detalle de noticia, Galerías, Videos, Programación, Quiénes somos, Contacto, Política de privacidad. No se vieron las páginas internas de patriciafaure.com; se diseñan con el mismo lenguaje visual (decisión del builder, a revisar con el usuario en la primera demo).

### Sistema visual (medido en patriciafaure.com)

- Tipografías: Druk Condensed (titulares) y Special Elite (menú y textos). Druk es de pago: se usa **Anton** como sustituto libre. Si el cliente compra Druk, es cambiar un archivo.
- Colores: amarillo de fondo, rojo y negro. Valores exactos se toman del sitio de referencia con el inspector.
- Movimiento: scroll suave con Lenis (el sitio de referencia lo usa), marquesinas infinitas, revelado de títulos por letra, apariciones al hacer scroll, hover en la lista numerada. Implementado con GSAP y ScrollTrigger (GSAP ya está en `stereoface`).
- Responsive: debe funcionar en celular; se compara contra el sitio de referencia en 375 px y en escritorio.

### Datos y migración

- Script `migrate:wp` que lee `https://www.holaestereo.com/wp-json/wp/v2/` (posts, categories, media, pages) y escribe en PostgreSQL. Se puede repetir sin duplicar (upsert por id de WordPress).
- Descarga los archivos de medios a `public/media/` (o almacenamiento equivalente) y reescribe las rutas dentro del HTML de cada noticia.
- Tablas: `categories`, `posts`, `media`, `pages`. Guardan el id de WordPress, slug, título, extracto, contenido HTML, fecha, categoría e imagen destacada.
- Next.js lee de PostgreSQL desde componentes de servidor. No llama a WordPress en tiempo de ejecución.
- Desarrollo local con PostgreSQL por `docker-compose` y `DATABASE_URL`.

### Reproductor "En vivo"

Botón fijo que abre un reproductor de audio. La URL del stream se lee de una variable de entorno `STREAM_URL`. Mientras no se tenga, el botón muestra "Pronto".

## Decisiones del builder (mis llamadas, para revisar)

- Anton como sustituto de Druk Condensed.
- Páginas internas diseñadas sin ver las de la referencia.
- Medios descargados al propio proyecto.
- PostgreSQL local con docker-compose.
- Primera entrega: portada completa y fiel; páginas internas funcionales con el mismo estilo; pulido fino después de la revisión del cliente.

## Pendientes del usuario

- URL del stream de la radio (no bloquea el inicio).
- Dónde se desplegará (no bloquea el inicio).
- Confirmar el push al repo `StevenJocz/holaestereo` cuando haya algo que mostrar (envío externo, se pide permiso antes).
