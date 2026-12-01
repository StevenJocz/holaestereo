# Notas de medición: patriciafaure.com

Medido el 2026-12-01 en el navegador integrado, a 1440 × 900 y a 375 × 812, con `getComputedStyle`, `getBoundingClientRect`, `element.getAnimations()` y muestreo de transformaciones. Los parámetros de animación (duraciones, curvas, escalonado) se leyeron como valores numéricos. **No se copió código, fuentes ni imágenes del sitio**: el código de Hola Estereo es propio y solo reproduce estas medidas.

## Escala fluida

- El sitio escala todo con la `font-size` del `<html>`: `1rem = 10px` exactos al ancho de diseño, y crece o encoge con el viewport (`font-size = 1000 / ancho-de-diseño × 1vw`).
- Anchos de diseño: **375** (por debajo de 768 px), **1240** (desde 768 px) y **1440** (desde 1320 px).
- Diseño "móvil" (menú en botón redondo, títulos más chicos): `(orientation: portrait), (orientation: landscape) and (width <= 960px)`.
- `html { overflow-x: clip }`: las bandas giradas nunca generan scroll horizontal.

Todas las medidas siguientes van en rem de ese sistema (1rem = 10 px al ancho de diseño).

## Paleta de Hola Estereo (la que se usa)

Decisión del dueño (2026-12-01): se conservan los colores **originales de Hola Estereo**, medidos en holaestereo.com. De patriciafaure.com solo se toman maquetación, tamaños, espacios, tiempos, curvas y movimiento; sus colores se ignoran.

| Token (`src/app/tokens.css`) | Valor | Uso |
|---|---|---|
| `--red` | `#FE0405` (rgb 254, 4, 5) | color principal de marca: banda de marquesina, botón redondo, botón «En vivo», cursor, puntos, hover de enlaces |
| `--blue` | `#015DAA` (rgb 1, 93, 170) | segundo campo de marca: fondo a sangre de la sección grande tipo "Collections" (texto blanco), segunda marquesina, círculos del pie, acentos |
| `--black` | `#000000` | barra de anuncio, botón «Menú» |
| `--white` | `#FFFFFF` | fondo principal de página |
| `--ink` | `#222222` | titulares y texto |
| `--footer` | `#111111` | fondo del pie (texto blanco) |

Correspondencia con los colores de la referencia:

| patriciafaure.com | Hola Estereo |
|---|---|
| campo amarillo (secciones, p. ej. la lista numerada) | blanco `#FFFFFF` con texto negro `#222` (clase `.bg-white`) |
| banda roja de marquesina, botón redondo rojo | rojo `#FE0405` con texto blanco (`.marquee` por defecto, `.bg-red`) |
| banda amarilla con texto rojo (segunda marquesina, girada +1° e inversa) | azul `#015DAA` con texto blanco (`.marquee--blue`) |
| sección grande tipo "Collections" a pantalla completa | azul `#015DAA` a sangre con texto blanco (`.bg-blue`) |
| pie gris `#E5E5E5` con círculos negros | pie `#111111` con texto blanco y círculos azules |
| negro `#090909` (barra de anuncio, botón Menu) | negro `#000000` |

Con el menú en `mix-blend-mode: difference`, los enlaces se leen negros sobre blanco y anaranjados (el complemento del azul) sobre `#015DAA`; en la referencia, azules sobre amarillo. Es el mismo mecanismo.

## Colores medidos en la referencia (solo como registro; no se usan)

| Token | Valor | Uso en la referencia |
|---|---|---|
| amarillo | `rgb(255, 213, 0)` = `#FFD500` | fondo de la sección de lista numerada (Collections), banda inferior de marquesina, insignia amarilla |
| rojo | `rgb(245, 5, 7)` = `#F50507` | banda superior de marquesina, botón redondo (CTA), punto del cursor, puntos del pie, hover de enlaces del pie |
| negro | `rgb(9, 9, 9)` = `#090909` | texto, barra de anuncio, botón "Menu", círculos del pie, botón primario |
| blanco | `#FFFFFF` | fondo del `<html>` (el hero va sobre blanco), texto sobre rojo/negro |
| gris fondo pie | `rgb(229, 229, 229)` = `#E5E5E5` | pie y fondo de las fotos mientras cargan |
| gris texto legal | `rgb(73, 73, 73)` = `#494949` | fila legal del pie |
| gris precio | `rgb(101, 101, 101)` = `#656565` | precio/fecha en tarjetas |

En la referencia el fondo de página es blanco y el amarillo aparece por secciones (la lista numerada ocupa toda una pantalla amarilla). En Hola Estereo esa sección grande va en azul (ver la correspondencia de arriba).

## Tipografía

- Titulares: Druk Condensed (de pago) → en Hola Estereo **Anton** (`next/font/google`, peso 400).
- Texto, menú, etiquetas: **Special Elite**, fallback `"Courier New", monospace`.
- Texto base del `body`: 1rem / 1.5.

| Estilo | Escritorio | Móvil | Notas |
|---|---|---|---|
| `title-2xl` (COLLECTIONS, BACK STAGE, frases) | 30rem / 0.82 | 10rem / 0.82 | negro, mayúsculas |
| `title-xl` (FINE ART del hero) | 20rem / 0.82 | 10.6rem / 0.82 | |
| `title-lg` (nombres de la lista numerada) | 12.8rem / 0.78 | 9.6rem / 0.78 | hover: color rojo |
| números de lista (`subtitle`) | 2rem / 1.5, `letter-spacing: 0.03em` | igual | padding .4rem 1rem; hover: fondo negro que crece con `scaleY` desde abajo, texto blanco, giro −2.48° |
| menú de cabecera | 1.5rem / 1, `letter-spacing: .045rem`, mayúsculas | (oculto) | padding 1rem 1rem .5rem, separación 1rem |
| etiquetas Log in / Cart | 1.2rem / 1, `letter-spacing: .05em` | | |
| marquesina | 12.8rem / 1.5 | 6.4rem / 1.5 | mayúsculas |
| enlaces del pie | 3.6rem / 0.88, mayúsculas | igual | separación .5rem |
| título de bloque del pie | 1rem, mayúsculas, Special Elite | | |
| texto de botón redondo (CTA) | 2.4rem / 1.5, `letter-spacing: .072rem`, mayúsculas, girado −2.77° | 2rem | |
| botón primario | 1.6rem, `letter-spacing: .048rem`, alto 6rem, fondo negro | | hover: opacidad, .15s |
| tarjeta de producto | título 1.6rem mayúsculas; precio 1.3rem gris; número 2rem blanco sobre la foto | | foto `aspect-ratio: 340/490`, fondo `#E5E5E5` |

## Barra de anuncio

- Negra, texto blanco, Special Elite 1.2rem centrado. Alto 28 px (padding .5rem 2rem).
- Botón de cerrar (×) de 16 px a la derecha (1rem del borde).
- Rota entre dos mensajes ("Welcome into my world" / "Complimentary shipping…"). Hola Estereo usa un solo mensaje fijo.

## Cabecera

- Dos capas fijas (`position: fixed`, `z-index: 99`), sin fondo:
  1. Barra con logo (círculo de 5rem en escritorio, 7rem en móvil) y acciones a la derecha. Padding 2rem; alto 9rem en escritorio.
  2. Menú (dos grupos: tres enlaces a la izquierda junto al logo y cuatro a la derecha antes de las acciones) con texto **blanco** y `mix-blend-mode: difference`: se lee negro sobre blanco, azul sobre amarillo y blanco sobre negro/rojo.
- No se oculta al hacer scroll: queda siempre visible. Solo baja lo que ocupa la barra de anuncio: arriba del todo está desplazada `translateY(20px)` (alto de la barra, 28 px, menos 8 px) y al bajar el scroll sube hasta 0.
- Hover de enlaces: no cambian de color; el **cursor** los encierra con cuatro esquinas (ver Cursor). Transición de transform .3s `cubic-bezier(0.165, 0.84, 0.44, 1)` (power3.out).
- Móvil: los grupos de enlaces desaparecen; aparece un botón negro redondo de 7rem con "Menu" (1.6rem, girado 2°). Abre un panel blanco a pantalla completa: se descubre con `clip-path: inset(0 0 100% 0) → inset(0)` en 1.2s power3.out; cada enlace (Druk enorme, centrado, ~7.3rem en 375 px) entra letra por letra con el mismo revelado de títulos, 0.07s entre enlaces; el botón se convierte en × (escala 0 → 1 en .6s).

## Marquesinas

- Banda roja (`#F50507`) con texto blanco girada **−1°**; banda amarilla con texto rojo girada **+1°** y en **sentido inverso**. Las dos van solapadas en el hero.
- Texto: display 12.8rem / 1.5 (6.4rem en móvil); alto de banda = 1.5 × tamaño (19.2rem); separación entre frases 4rem (3rem en móvil), y el mismo espacio al final del grupo.
- Implementación medida: pista con dos grupos idénticos y animación CSS `translateX(0 → -50%)`, `linear`, infinita. Duración 60s (hero), 40s y 50s (otras). El grupo del hero mide 14 171 px a 1440 → **236 px/s**; en 375 px el grupo mide 7 486 px con la misma duración → **≈125 px/s**. O sea: la velocidad escala con el tamaño de letra.
- Se pausan (`animation-play-state: paused`) cuando salen de pantalla y con `prefers-reduced-motion: reduce`.

## Revelado de títulos por letra

- Cada título se parte en palabras (`inline-block`, `nowrap`) y letras (`inline-block`).
- Cada letra: `scaleY 0 → 1` con `transform-origin: 50% 100%` (crece desde la base), **duración 0.8s**, **escalonado 0.015s** por letra, **ease `power3.out`**. Variante inversa: origen `50% 0%`.
- Se dispara con IntersectionObserver (umbral 0, sin margen, una sola vez) al entrar en vista; si ya está a la vista al cargar, arranca al montarse. Varios títulos hermanos en cascada: 0.08s entre ellos.
- Con `prefers-reduced-motion` no se oculta ni se anima nada.

## Texto de máquina de escribir

- Letra por letra: opacidad 0 → 1 en 0.1s `sine.out`, paso de min(0.045s, (5s − 0.1s)/letras) entre letras, con un cursor (caret) que sigue a la última letra y se desvanece 0.3s después (0.2s). (Anotado para la Tarea 7; no forma parte de los componentes de esta tarea.)

## Scroll suave

- Lenis 1.3.26 con **opciones por defecto** (`lerp: 0.1`, `smoothWheel: true`, `syncTouch: false`, `wheelMultiplier: 1`), movido por el ticker de GSAP (`gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`). Respeta `prefers-reduced-motion`.

## Cursor

- Solo con `(hover: hover) and (pointer: fine)`; el cursor nativo se mantiene.
- Punto rojo de 10 px (círculo de 100 px a escala 0.1) que sigue al puntero: 0.25s `expo.out`.
- Sobre `a, button, [role=button], input, select, textarea, label, summary`: el punto se encoge a 0 (0.3s `expo.out`) y cuatro esquinas de 8 px (líneas de 1 px blancas con `mix-blend-mode: difference`) encierran el elemento con 7 px de margen, cada una con un leve giro distinto (−3°, 2°, 4°, −2°).

## Botón redondo rojo (CTA)

- Círculo de 26rem rojo, texto blanco Special Elite 2.4rem mayúsculas girado −2.77°, subrayado dibujado a mano.
- Hover: el fondo pasa a negro (0.3s power3.out).
- Entrada: el círculo escala 0 → 1 (`back.out(1)`, 0.8s) y luego aparece el texto.

## Pie

- Fondo `#E5E5E5`, padding superior 2rem (6rem en móvil). Columna con 13.5rem de separación (0 en móvil).
- Arriba: bloques de enlaces (título 1rem Special Elite; enlaces display 3.6rem/0.88, hover rojo en 0.3s `power1.out`) y bloque de contacto (título display 3.6rem, correo en Special Elite 1rem con punto rojo de 5 px).
- A la derecha, tres círculos negros de 29rem (2rem de separación) con etiqueta blanca 1.4rem/1.6em mayúsculas; en reposo están a escala 0.92; en hover aparece un punto rojo junto a la etiqueta.
- Fila legal: Special Elite 1.2rem gris `#494949`, padding 3rem 0, extremos (enlaces legales a la izquierda, copyright a la derecha).
- Abajo: el nombre de la marca en display a todo el ancho (ajustado al ancho: 420 px de letra a 1440), con el logo en un círculo de 23rem encima, cerca del centro.
- Móvil: todo centrado en una columna; los círculos debajo de los enlaces.

## Capturas de referencia

Guardadas fuera del repositorio (contienen fotos de la autora, no se versionan), en la carpeta temporal de la sesión, `scratchpad/ref/`:

- `ref-1440-hero.jpg`: cabecera, barra de anuncio y hero a 1440.
- `ref-1440-menu-hover.png`: hover del menú con las esquinas del cursor.
- `ref-lista-amarilla.jpg`: lista numerada sobre amarillo con la cabecera en `difference`.
- `ref-1440-pie.jpg`: pie a 1440.
- `ref-375-cabecera.jpg`, `ref-375-menu-abierto.jpg`: cabecera móvil y menú abierto a 375.

## Portada (Tarea 7)

Medido en el navegador integrado a 1440 × 900 y 375 × 812 sobre la portada de la referencia, y comparado sección por sección con la de Hola Estereo. Valores en rem del sistema fluido.

| Sección (referencia → Hola Estereo) | Medidas de la referencia | Hola Estereo / diferencias |
|---|---|---|
| Hero "FINE ART" → "HOLA ESTEREO" | Lienzo 80.5rem de alto (81.2rem en móvil), 9.5rem bajo el borde superior (1rem en móvil), márgenes laterales 4rem (1rem). Marco con esquinas de 105rem y padding 5rem con las dos palabras `title-xl` a los lados. Entrada: letras 0.8 s / 0.015 s power3.out; 0.65 s después, cinco paneles crecen desde el centro (escala 0 → 0.30, 0.45, 0.60, 0.75 y 1; giros −3.8°, 2.5°, −3.8°, 2.3° y 0°; recorte del 25 % → 0; 0.15 s entre paneles; ~1.6 s expo.out). | Igual en tiempos, escalas y giros. Los paneles son de color (azul/rojo) en vez de fotos y el último (azul) lleva «HOLA ESTEREO» ajustado al ancho, «106.7 FM» y el lema. Marco más ancho (120rem) porque Anton es más ancha. En móvil las palabras del marco van apiladas y el nombre en dos líneas. |
| Marquesinas del hero | Empiezan 12rem antes del final del lienzo; la segunda se solapa −6rem (−2rem en móvil); el bloque se mete 1.4rem en la sección siguiente. | Igual: roja «ALEGRE Y POPULAR» (−1°) y azul «106.7 FM · SANTA FE DE ANTIOQUIA» (+1°, inversa). Primera sección en y = 1118 (1440) y 898 (375), igual que la referencia. |
| Collections → Noticias por categoría | Padding 9rem 2rem 16rem (19.8rem 2rem 6rem en móvil); título `title-2xl` con esquinas; lista 12rem debajo (6rem), 2rem entre elementos (1.4rem); número `subtitle` con padding .4rem 1rem y .4rem de separación; nombre `title-lg`. Hover: fondo que sube con `scaleY` desde abajo y giro −2.48° en el número (.3s power3.out), nombre en rojo, tres fotos (30rem 3/4, 22rem 3/4, 24rem 1/1) que crecen girando (7.8°, −5.2°, 7.1°). Botón redondo 8rem debajo (6rem en móvil). Fotos ocultas en móvil. | Fondo azul a sangre, texto blanco; el fondo del número es blanco con número azul; el nombre pasa a rojo. Las fotos salen de las noticias de muestra y se miden desde el borde del nombre (no desde el centro) porque los nombres son más anchos. Lista de 5 (la referencia tiene 9), así que la sección mide 1745px en vez de 2392. Nombres con un tamaño común ajustado al más largo: 128px a 1440 (cabe ENTRETENIMIENTO), 51px a 375 (la referencia usa 96px; con Anton no cabe). |
| Backstage → Galerías y videos | Padding superior 6.5rem (3rem); título `title-2xl` (16rem en móvil) que monta 3rem (4rem) sobre una imagen de 138.5 × 78.7rem (33.5 × 61.8rem); botón redondo en el centro. | «GALERÍAS Y VIDEOS» ocupa dos líneas (la referencia, una). Dos botones («Ver galerías», «Ver videos»), de 20rem en móvil. Imagen: una foto de noticia de la muestra. |
| Book / Preorder → Pauta | Panel negro de 95.9rem con margen lateral 2rem; título `title-lg` con 14rem arriba; dos notas en máquina de escribir giradas (4.4° y −5.3°); imagen de 91.8 × 65.3rem girada −1.34°; botón redondo arriba a la derecha (−4.7rem, −13rem); palabra gigante partida a los lados; dos marquesinas al pie (−5rem). | El brief lo pone al final («¿Quieres pautar con nosotros?»). Título en dos líneas, así que el panel mide 99.9rem, la tarjeta baja a 40rem y las notas suben a 5rem. Tarjeta azul con WhatsApp y correo; notas = enlaces a WhatsApp y correo; palabra «PAU / TA». |
| Words highlight → frases | Padding 9rem 0 (4.5rem); seis líneas `title-2xl` (16rem en móvil) con 2rem entre líneas, cada una con revelado por letra. | Seis frases de la emisora. Cada línea reduce su letra solo si una palabra no cabe (en móvil quedan entre 83 y 160px). «DE ANTIOQUIA.» parte en dos líneas a 1440. |
| About me → Quiénes somos | Padding superior 22.4rem (3rem); contenedor rojo con marquesina; panel con −42rem de margen y padding 9rem 0 12rem (5rem 0 6rem); foto 48.5 × 72.7rem (30.2 × 45.2rem) que sobresale 6.8rem del rojo; títulos blancos `title-2xl` de 80rem encima; cita girada 7.9° a la izquierda (oculta en móvil); botón amarillo. | Igual. La foto es una tarjeta azul con el logo en un disco blanco; el botón es blanco con texto negro (el amarillo pasa a blanco). En móvil el texto de «Quiénes somos» se muestra debajo del título (en la referencia la cita se oculta, pero aquí es el contenido). |
| Gifts → Lo último | Padding 13rem 1rem 6.5rem (9rem 1rem); título `title-2xl`; tres columnas de 38.8rem con las de los lados subidas 27rem; 6rem entre título y grilla; botón 6rem debajo. En móvil una columna con 3rem de separación. | Igual con `PostCard` (sin precio). El título se limita a 58.9rem (lo que queda entre las columnas de los lados) y se ajusta: «LO / ÚLTIMO» a 214px. En móvil el orden es cronológico. |

Diferencias que quedan, a propósito:

- La referencia tiene una foto a pantalla completa entre Book y Words (`ai-full-photo`); el brief no la pide y no se puso.
- Las marquesinas de la referencia se desplazan además un poco con el scroll (parallax) y el texto del hero sube 4.75rem al bajar; no se reprodujo.
- La entrada de los paneles del hero usa `inset()` en vez del polígono algo torcido de la referencia.
