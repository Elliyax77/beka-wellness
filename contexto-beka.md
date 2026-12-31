# CONTEXTO — BÊKA Wellness Oasis (3ĒKA)

> ⚠️ **REGLA OBLIGATORIA**
> Cada vez que se realice cualquier cambio en la web (nuevo componente, nueva sección, cambio de fotos, ajuste de rituales, horarios, enlaces de reserva o datos de ubicación), este archivo **debe actualizarse** para reflejar el estado actual del proyecto. El contexto siempre debe estar sincronizado con el código.

---

## ¿Qué es este proyecto?
Sitio web oficial / concepto digital interactivo de **BÊKA Wellness Oasis** (`3ĒKA`), un santuario de bienestar **exclusivo para mujeres ("only for her")** ubicado en **Calle Manzana 7, Local 555 · El Viñedo, Valencia, Estado Carabobo, Venezuela**.

Su propuesta combina movimiento consciente, tecnología estética y club social femenino en un refugio arquitectónico silencioso, evitando la fatiga de scroll vertical excesivo mediante escenarios interactivos, carruseles táctiles `scroll-snap` y un armador de visita personalizada ("Clase + Spa"):
- **Movimiento:** Hot Pilates, Power Bike (Dark Room), Yoga Flow y Entrenamiento Funcional.
- **Spa & Tecnología Estética:** Beka Sculpt, Beka Tech, Beka Full, Drenaje Linfático, Masaje de Descanso Profundo y Láser & Nutrición.
- **Social Club & Boutique:** Barra de matcha ceremonial y batidos proteicos, café de especialidad, celebraciones privadas (*BÊKA Birthdays*), boutique de activewear y skincare coreano.

- **Repositorio oficial en GitHub:** [https://github.com/Elliyax77/beka-wellness](https://github.com/Elliyax77/beka-wellness)
- **Web en producción (Vercel):** [https://beka-wellness.vercel.app](https://beka-wellness.vercel.app)
- **Rama principal:** `main`
- **Configuración de despliegue:** `vercel.json` (build Vite a `dist`, caché inmutable para `/images` y `/assets`, rewrites SPA; conectado automáticamente a GitHub)
- **Plataforma de reservas:** [https://bekawellness.simplybook.me/](https://bekawellness.simplybook.me/)
- **WhatsApp Concierge:** `+58 412-7886263` (`584127886263`)
- **Instagram:** [@bekawellness](https://www.instagram.com/bekawellness/)
- **Ubicación Google Maps:** Beka Wellness Oasis (`10.2147802, -68.0164292` — El Viñedo / La Viña, Valencia)
- **Crédito de diseño y desarrollo:** Unleash AI (`https://unleash-ia.vercel.app/`)

---

## Stack tecnológico
- **Framework:** React 19 + Vite 6
- **Animaciones & Coreografía:** Framer Motion (`^12.6.0`) — parallax sutil por GPU en el Hero (`useScroll` + `useTransform`), crossfades cinematográficos con desenfoque sutil (`AnimatePresence mode="popLayout"` + `filter: blur(4px -> 0px)`), bandeja flotante de concierge, lightbox arquitectónico y soporte completo para `prefers-reduced-motion`.
- **Íconos:** Lucide React (`^0.487.0`)
- **Experiencia Mobile-Native:** `viewport-fit=cover`, `theme-color` obsidiana (`#110b0c`), `safe-area-inset-*`, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, feedback inmediato `:active` (`scale(0.96–0.97)` en `140ms`) y estados `:hover` encapsulados en `@media (hover: hover) and (pointer: fine)`.
- **Tipografías:**
  - Wordmark oficial: SVG vectorial propio `3ĒKA` (`src/components/BekaWordmark.jsx`) fiel al letrero arquitectónico físico del local.
  - Display / Títulos: **Unbounded** (`600–800`, tracking negativo `-0.025em` a `-0.03em`)
  - Cuerpo / Horarios / Lectura: **Manrope** (`300–700`, con `font-variant-numeric: tabular-nums` en horas, contadores y duraciones)
- **CSS:** Vanilla CSS modular (`src/styles/global.css` + `src/App.css`, sin Tailwind CSS).
- **Mapa georreferenciado propio:** `src/components/ValenciaMap.jsx` + `src/data/valenciaMapData.js` con red vial real de OpenStreetMap del norte de Valencia (La Viña, El Viñedo, Guaparo, Prebo, El Parral).

---

## Identidad Visual y Paleta de Colores
Estética de **santuario arquitectónico a la luz de las velas** (*Candlelit Architectural Sanctuary*): rechaza tanto la estética agresiva de gimnasio convencional como el cliché pastel "girly" de spa.

- **Obsidiana profunda (Lienzo principal):** `--bg-obsidian: #110b0c`
- **Espresso oscuro (Superficie secundaria / Horarios / Pausa):** `--bg-espresso: #191213`
- **Vinotinto firma BÊKA:** `--bg-wine: #68141f` / `--bg-wine-hover: #7d1927` (barra inferior fija del Hero, pills activas, CTAs de concierge y núcleo del pin del mapa)
- **Vinotinto profundo (Footer arquitectónico):** `--bg-wine-deep: #460c14`
- **Piedra Travertino cálida (Sección Spa & Tech):** `--bg-travertine: #ece3d8`
- **Seda cálida (Texto principal sobre oscuro):** `--text-silk: #f4ede4`
- **Champagne / Travertino acento:** `--text-rose-tint: #dfc7b0`
- **Texto secundario sobre oscuro:** `--text-warm-muted: #c2b6ac`
- **Tinta oscura sobre travertino:** `--text-dark: #191213` y `--text-dark-muted: #554643`

---

## Estructura del proyecto
```
beka-wellness/
├── public/
│   ├── images/
│   │   ├── beka-hero-cinema.webp    ← Hero cinematográfico a pantalla completa (precargado)
│   │   ├── beka-woman-pilates.webp  ← Escenario experiencia: Hot Pilates & Yoga Flow
│   │   ├── beka-bike.webp           ← Escenario experiencia: Power Bike Dark Room
│   │   ├── beka-matcha.webp         ← Escenario experiencia: Matcha & Social Club
│   │   ├── beka-woman-calm.webp     ← Escenario experiencia: Santuario de Calma & Spa
│   │   ├── beka-spa.webp            ← Visual sticky en sección Travertino (Spa & Tech)
│   │   ├── beka-pilates.webp        ← Imagen de respaldo / archivo de estudio Pilates
│   │   ├── beka-facade.webp         ← Foto real de la fachada 3ĒKA y equipo en Valencia
│   │   ├── beka-community.webp      ← Foto real de la comunidad celebrando dentro de BÊKA
│   │   └── beka-interior-real.webp  ← Foto real de la sala principal de entrenamiento BÊKA
│   └── favicon* / apple-touch-icon.png
├── src/
│   ├── App.jsx                      ← Ensamblador interactivo (Escenario Experiencias, Combinador, Spa Filtrable, Horario Hoy, Mosaico + Lightbox, Primera Visita + 4.7 Google Maps y Barra Concierge)
│   ├── App.css                      ← Estilos completos responsivos y reglas mobile-native
│   ├── main.jsx                     ← Punto de entrada React 19
│   ├── styles/
│   │   └── global.css               ← Tokens CSS, curvas físicas (--ease-out, --ease-drawer), reset y reduced-motion
│   ├── data/
│   │   ├── bekaData.js              ← Datos de marca, waBookingUrl(), waFirstVisitPlansUrl(), waCustomVisitUrl(), EXPERIENCES, RITUAL_FILTERS, SPA_RITUALS, MOOD_JOURNEYS, MEMBER_VOICES, FIRST_VISIT_FAQS, getTodayScheduleDay(), SCHEDULE y HOUSE_GALLERY
│   │   └── valenciaMapData.js       ← Geometría vial georreferenciada de Valencia Norte para el mapa SVG oscuro
│   └── components/
│       ├── BekaWordmark.jsx         ← Logotipo SVG arquitectónico 3ĒKA con subtítulo opcional
│       └── ValenciaMap.jsx          ← Mapa oscuro interactivo de El Viñedo / La Viña con pin animado y enlace directo a Google Maps
├── DESIGN.md                        ← Resumen del sistema de diseño visual de BÊKA
├── PRODUCT.md                       ← Verdad de producto, promesa y servicios de BÊKA
├── contexto-beka.md                 ← Documento de contexto y reglas obligatorias del proyecto BÊKA
├── package.json                     ← Dependencias (React 19, Vite 6, Framer Motion, Lucide React)
└── vite.config.js                   ← Configuración de Vite
```

---

## Secciones y Elementos Interactivos de la Web (en orden de navegación)
1. **Header Cinematográfico (`beka-header`):**
   - Respeta `safe-area-inset-top`, transparente sobre el Hero y translúcido con blur (`is-solid`) tras hacer scroll (`> 48px`).
   - En escritorio: enlaces simétricos alrededor del wordmark `3ĒKA`. En móvil: drawer animado rápido (`220ms`) e Instagram.
2. **Viewport 1 — Hero Full-Viewport + Cápsulas Esculpidas (`#inicio`):**
   - `100svh` a sangre completa sin franjas sólidas inferiores que corten la fotografía, parallax suave por GPU sobre `beka-hero-cinema.webp` y titular `APAGA / EL RUIDO. / VUELVE A TI.`
   - Acciones principales en cápsulas redondeadas: botón protagonista vinotinto con orbe circular de acción (**Reservar primera visita ↗**) + cápsula secundaria en cristal translúcido (**Ver horarios**).
3. **Viewport 2 — Escenario Interactivo de Experiencias (`#experiencias`):**
   - **En Escritorio (`beka-stage-desktop`):** Índice arquitectónico a la izquierda + **un único escenario fotográfico monumental** a la derecha con precarga en `requestIdleCallback` y crossfade líquido (`blur(4px -> 0px)` + `scale`) sin obligar a hacer scroll por 4 bloques gigantes.
   - **En Móvil (`beka-exp-mobile`):** Píldoras sincronizadas + galería horizontal nativa `scroll-snap-type: x mandatory` (`86vw` con asomo de la siguiente tarjeta), reduciendo más del 65% la fatiga de scroll vertical.
   - **Jerarquía limpia:** Una sola acción principal contextual por espacio (`Reservar clase`, `Reservar bici`, `Consultar evento`, `Agendar cabina`) acompañada de una nota práctica útil (medias antideslizantes, ajuste de bici, sesiones sin membresía).
4. **Puente Interactivo — "¿Qué te pide el cuerpo hoy?" (`#pausa`):**
   - Selector aterrizado con 4 objetivos reales (*Bajar revoluciones*, *Tonificar y desinflamar*, *Cardio y post-entreno*, *Solo cabina y cuidado*) que muestra combinaciones habituales de alumnas con un único CTA principal (**Reservar esta combinación**).
5. **Viewport 3 — Pasaje Travertino: Cabinas Privadas & Aparatología (`#rituales`):**
   - Fondo piedra travertino (`#ece3d8`), visual sticky y filtros instantáneos (*Todos*, *Moldeado & Drenaje*, *Masajes*, *Láser & Aparatología*).
   - Cada fila tiene una acción principal limpia (**Agendar**) más un botón circular discreto `+` (`36px`) para combinar en la bandeja sin competir visualmente.
6. **Viewport 4 — Horario Semanal Inteligente (`#horarios`):**
   - Detecta automáticamente el **día actual de la semana** (`getTodayScheduleDay()`) y lo marca con un punto champagne.
   - Incluye botón principal **Reservar**, icono discreto `+` para combinar con cabina y explicación clara de cuándo usar **SimplyBook** (alumnas activas) vs. **WhatsApp** (primera visita o planes).
7. **Viewport 5 — Conoce la Casa en El Viñedo (`#comunidad`):**
   - **En Escritorio:** Mosaico editorial asimétrico de 3 columnas en un solo viewport.
   - **En Móvil:** Tira horizontal `scroll-snap` con contador en vivo (`1 / 3`).
   - **Lightbox Arquitectónico:** Vista ampliada a pantalla completa al tocar cualquier foto real.
8. **Viewport 6 — Primera Visita, Calificación 4.7 & Voces Reales (`#primera-visita`):**
   - Columna izquierda: barra verificable de **4.7 en Google Maps** con estrellas SVG geométricas (sin emojis) enlazada directo a Google Maps + 3 testimonios concretos de alumnas en Valencia.
   - Columna derecha: franja con horarios reales de apertura (`Lun a Vie 7:00 AM – 7:30 PM | Sáb 8:30 AM – 1:00 PM`), acordeón hairline de logística real (clases sueltas/planes, medias antideslizantes, estacionamiento frente al local en Calle Manzana 7, SimplyBook vs. WhatsApp) y CTA único para consultar precios y planes.
9. **Viewport 7 — Mapa Oscuro de Valencia (`#ubicacion` — `ValenciaMap.jsx`):**
   - Mapa vectorial oscuro georreferenciado del norte de Valencia con `EL VIÑEDO`, pin pulsante y enlace a Google Maps.
10. **Isla Flotante Inferior en Liquid Glass (`beka-glass-island`):**
    - Isla flotante translúcida estilo iOS 26 Liquid Glass (`backdrop-filter: blur(22px) saturate(190%) contrast(106%)`, reflejo especular de menisco en `inset box-shadow` + `::before` radial) que aparece al bajar del Hero y se oculta suavemente frente al Footer, respetando `env(safe-area-inset-bottom)` y `prefers-reduced-transparency`.
    - Muestra atajos directos (*Clases*, *Spa*, *Hoy*, *Planes* + botón cápsula *Reservar ↗*) resaltando automáticamente la sección actual al hacer scroll, y se transforma en la bandeja **Visita combinada (N)** cuando la usuaria agrega clases o sesiones con `+ Combinar`.

---

## Reglas de diseño y funcionamiento a respetar
- **Cero recortes laterales en móvil (CSS Grid seguro):** Toda columna de CSS Grid debe usar `minmax(0, 1fr)` (nunca `1fr` crudo) y `min-width: 0` en sus hijos, con `overflow-x: clip` en `.beka-page`, `main` y `section` para que ningún carrusel ni fila desborde el ancho del iPhone.
- **Controles autoexplicativos en táctil:** En móvil no existe tooltip de hover; usar botones etiquetados (`+ Combinar` / `✓ Combinado`), grillas que muestren todas las opciones sin píldoras cortadas (2x2 en espacios/objetivos, 6 columnas iguales `Lun–Sáb` en horario y `flex-wrap` en filtros de Spa).
- **Jerarquía clara:** Evitar barras flotantes redundantes mientras no haya selección activa; usar una sola acción clara en tarjetas fotográficas y mantener el acceso rápido a WhatsApp dentro del menú móvil desplegable.
- **Copy aterrizado, sin clichés ni emojis de IA:** Textos directos, útiles y creíbles; prohibido usar iconos cliché como `Sparkles` o emojis Unicode en la interfaz.
- **Sin kickers ni etiquetas encima de títulos:** Prohibido colocar eyebrows/kickers sobre `h1`, `h2` o `h3`, ni numeración artificial `01/02/03`, ni tarjetas anidadas.
- **Mobile-Native obligatorio:** Todo `:hover` va dentro de `@media (hover: hover) and (pointer: fine)`, todo control interactivo lleva `:active { transform: scale(...) }` rápido (`140ms`) y las barras fijas respetan `safe-area-inset-*`.
- **Vanilla CSS y cero scroll horizontal de página:** Sin Tailwind CSS; mantener `overflow-x: clip` en `html` y `body`, y usar `.tabular` en horas, contadores y duraciones.
