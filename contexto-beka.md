# CONTEXTO — BÊKA Wellness Oasis (3ĒKA)

> ⚠️ **REGLA OBLIGATORIA**
> Cada vez que se realice cualquier cambio en la web (nuevo componente, nueva sección, cambio de fotos, ajuste de rituales, horarios, enlaces de reserva o datos de ubicación), este archivo **debe actualizarse** para reflejar el estado actual del proyecto. El contexto siempre debe estar sincronizado con el código.

---

## ¿Qué es este proyecto?
Sitio web oficial / concepto digital interactivo de **BÊKA Wellness Oasis** (`3ĒKA`), un club de entrenamiento, spa y bienestar **exclusivo para mujeres ("only for her")** ubicado en **Calle Manzana 7, Local 555 · El Viñedo, Valencia, Estado Carabobo, Venezuela**.

La página está diseñada bajo una filosofía estricta de **cero saturación visual**:
- **En la página principal:** Solo 4 pósters cinematográficos con fotografía a pantalla completa como fondo y texto mínimo dentro de cada imagen (igual que el Hero), seguidos del mapa oscuro georreferenciado de El Viñedo.
- **Utilidades ocultas bajo demanda (iOS Bottom Sheet):** Los horarios semanales, la carta completa de tratamientos de cabina y las dudas/planes de primera visita permanecen ocultos a primera vista para no recargar el móvil, y se abren al instante en un panel deslizable con gesto táctil (`drag-to-dismiss`) desde la **isla flotante inferior en Liquid Glass** o desde el **menú superior**.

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
- **Animaciones & Gestos Físicos:** Framer Motion (`^12.6.0`) — parallax sutil por GPU en el Hero (`useScroll` + `useTransform`), crossfades de fondos a pantalla completa (`AnimatePresence mode="popLayout"` + `filter: blur`), y Bottom Sheet interactivo con seguimiento 1:1 del dedo (`useMotionValue` + `drag="y"` + cierre por distancia o velocidad).
- **Íconos:** Lucide React (`^0.487.0`) — emblema `B` oficial y wordmark `3ĒKA` vectoriales propios (`public/favicon.svg`, `src/components/BekaWordmark.jsx`).
- **Experiencia Mobile-Native & Liquid Glass:** `viewport-fit=cover`, `theme-color` obsidiana (`#110b0c`), `safe-area-inset-*`, refracción translúcida estilo iOS 26 (`backdrop-filter: blur(22px) saturate(190%)`), `touch-action: manipulation` y soporte para `prefers-reduced-motion` y `prefers-reduced-transparency`.
- **Tipografías:** **Unbounded** (`600–800`) para titulares arquitectónicos y **Manrope** (`300–700`, `tabular-nums`) para lectura y horarios.
- **CSS:** Vanilla CSS modular (`src/styles/global.css` + `src/App.css`, sin Tailwind CSS).

---

## Estructura del proyecto
```
beka-wellness/
├── public/
│   ├── images/                      ← Fotografías (.webp) usadas como fondos inmersivos full-bleed
│   └── favicon* / apple-touch-icon* ← Emblema B oficial de BÊKA en alta resolución (512x512 / SVG / ICO)
├── src/
│   ├── App.jsx                      ← 4 frames visuales full-bleed + Mapa + Isla Liquid Glass + Sheet deslizable oculto
│   ├── App.css                      ← Estilos full-bleed, cristal translúcido Liquid Glass y Bottom Sheet táctil
│   ├── main.jsx                     ← Punto de entrada React 19
│   ├── styles/
│   │   └── global.css               ← Tokens CSS Obsidiana/Vinotinto/Champagne, curvas físicas y reset móvil
│   ├── data/
│   │   ├── bekaData.js              ← Datos de marca, experiencias, rituales de spa, horarios, FAQs y testimonios
│   │   └── valenciaMapData.js       ← Red vial OpenStreetMap de Valencia Norte para el mapa SVG
│   └── components/
│       ├── BekaWordmark.jsx         ← Logotipo SVG arquitectónico 3ĒKA fiel al letrero real
│       └── ValenciaMap.jsx          ← Mapa oscuro interactivo de El Viñedo con enlace a Google Maps
├── DESIGN.md                        ← Resumen del sistema de diseño visual de BÊKA
├── PRODUCT.md                       ← Verdad de producto y servicios de BÊKA
├── contexto-beka.md                 ← Documento de contexto y reglas obligatorias del proyecto BÊKA
├── vercel.json                      ← Configuración de despliegue en Vercel
└── package.json                     ← Dependencias del proyecto
```

---

## Secciones y Elementos de la Web
### Flujo visual principal (ligero, 100% full-bleed)
1. **Header Superior (`beka-header`) & Menú Móvil:** Wordmark `3ĒKA` centrado y disparadores directos que abren los paneles ocultos de *Horarios*, *Menú Spa* y *Primera Visita*.
2. **Frame 1 — Hero (`#inicio`):** Imagen a pantalla completa (`100svh`), titular `APAGA / EL RUIDO. / VUELVE A TI.`, cápsula vinotinto **Reservar primera visita** con orbe circular y cápsula de cristal **Ver horarios**.
3. **Frame 2 — Salas & Club (`#espacios`):** Imagen de fondo a pantalla completa con selector flotante en cristal (*Hot Pilates* · *Power Bike* · *Matcha & Club*), título y descripción breve dentro de la imagen.
4. **Frame 3 — Spa & Cabinas (`#spa`):** Imagen de fondo a pantalla completa con texto breve adentro y botón para abrir la carta de tratamientos bajo demanda.
5. **Frame 4 — La Casa en El Viñedo (`#casa`):** Fotografía real de BÊKA como fondo a pantalla completa con selector de vistas (*Sala Principal* · *Fachada* · *Comunidad*), sello `4.7 en Google Maps` y acceso a la guía de primera visita.
6. **Frame 5 — Mapa Oscuro de El Viñedo (`#ubicacion`) & Footer (`beka-footer`).**

### Utilidades ocultas bajo demanda
7. **Isla Flotante Inferior en Liquid Glass (`beka-glass-island`):** Siempre accesible en la parte inferior con cristal translúcido real (*Horarios* · *Spa* · *Planes* · *Mapa* · **Reservar ↗**).
8. **Bottom Sheet Deslizable (`beka-sheet`):** Panel táctil con pestañas internas intercambiables (*Horarios*, *Spa & Cabina*, *Primera Visita*) que se puede cerrar deslizando hacia abajo con el dedo, tocando fuera o con `Escape`.

---

## Reglas de diseño y funcionamiento a respetar
- **Prohibido saturar el scroll principal con tablas o textos largos:** Nunca volcar tablas de horarios, listas largas de tratamientos ni acordeones abiertos en la página principal; toda utilidad densa vive dentro del Bottom Sheet bajo demanda.
- **Imágenes siempre como fondo inmersivo (estilo Hero):** Evitar diseños divididos de "imagen a un lado y bloque de texto al otro"; mantener las fotografías a sangre completa con el texto integrado adentro sobre velo oscuro.
- **Cero recortes laterales y controles táctiles limpios:** Mantener `overflow-x: clip`, grillas con `minmax(0, 1fr)` y cero emojis o iconos cliché de IA (`Sparkles`).
