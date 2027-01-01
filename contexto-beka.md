# CONTEXTO — BÊKA Wellness Oasis (3ĒKA)

> ⚠️ **REGLA OBLIGATORIA**
> Cada vez que se realice cualquier cambio en la web (nuevo componente, nueva sección, cambio de fotos, ajuste de rituales, horarios, enlaces de reserva o datos de ubicación), este archivo **debe actualizarse** para reflejar el estado actual del proyecto. El contexto siempre debe estar sincronizado con el código.

---

## ¿Qué es este proyecto?
Sitio web oficial / concepto digital interactivo de **BÊKA Wellness Oasis** (`3ĒKA`), un club de entrenamiento, spa y bienestar **exclusivo para mujeres ("only for her")** ubicado en **Urb. La Viña, Valencia — al lado de Búnker, frente a FICAMM (antigua Enoteca)** (`RIF J506708736`).

La página está diseñada bajo una filosofía estricta de **ritmo editorial intercalado en exactamente 4 secciones** y cero saturación visual:
- **Ritmo 1-2-3-4 (`Completa → Normal → Completa → Normal`):**
  1. **Completa (Hero):** Imagen a pantalla completa (`100svh`) con texto y cápsulas adentro.
  2. **Normal (Entrenamiento):** Texto limpio a la izquierda (*Hot Pilates* / *Power Bike*) + **imagen pequeña** enmarcada a la derecha.
  3. **Completa (Cabinas & Spa):** Imagen a pantalla completa (`86svh`) con texto breve adentro.
  4. **Normal (Matcha Bar & Tu Visita en Travertino):** **Imagen pequeña** a la izquierda + texto y datos prácticos (dirección, horario, `4.7` Google Maps) a la derecha.
- **Utilidades ocultas bajo demanda (iOS Bottom Sheet):** Los horarios semanales, el menú completo de tratamientos de cabina, las dudas/planes de primera visita y el mapa interactivo de El Viñedo permanecen ocultos a primera vista, y se abren al instante en un panel deslizable desde la **isla flotante inferior en Liquid Glass** o desde el **menú superior**.

- **Repositorio oficial en GitHub:** [https://github.com/Elliyax77/beka-wellness](https://github.com/Elliyax77/beka-wellness)
- **Web en producción (Vercel):** [https://beka-wellness.vercel.app](https://beka-wellness.vercel.app)
- **Rama principal:** `main`
- **Configuración de despliegue:** `vercel.json` (build Vite a `dist`, caché inmutable para `/images` y `/assets`, rewrites SPA; conectado automáticamente a GitHub)
- **Plataforma de reservas:** [https://bekawellness.simplybook.me/](https://bekawellness.simplybook.me/)
- **WhatsApp Concierge:** `https://wa.me/message/225UJ3RAVJOZK1` (`+58 412-7886263`)
- **Instagram:** [@bekawellness](https://www.instagram.com/bekawellness/) (`12,1 mil` seguidoras)
- **Ubicación Google Maps:** Beka Wellness Oasis (`Urb. La Viña, Valencia — al lado de Búnker, frente a FICAMM | antigua Enoteca`)
- **RIF oficial:** `J506708736`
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
### Las 4 secciones intercaladas (`Completa → Normal → Completa → Normal`)
1. **Sección 1 — Completa (`#inicio` — Hero):** Imagen a pantalla completa (`100svh`), titular `APAGA / EL RUIDO. / VUELVE A TI.`, cápsula vinotinto **Reservar primera visita** con orbe circular y cápsula de cristal **Ver horarios**.
2. **Sección 2 — Normal (`#entrenamiento` — Salas en Obsidiana):** Texto a la izquierda con selector limpio (*Pilates* · *Power Bike*, con las coaches **Vanessa Torres** A.M. y **Yasmira Rojas** P.M.) + **imagen pequeña** (`max-width: 410px` en desktop / `230px` alto en móvil) a la derecha.
3. **Sección 3 — Completa (`#spa` — Skincare, Nails, Masajes & Láser):** Imagen de fondo a pantalla completa (`86svh`) con texto breve adentro destacando su inclusión en el plan **The Luxe (175€)** o por cita individual.
4. **Sección 4 — Normal (`#club` — Coffee Shop & Boutique athleisure en Travertino):** **Imagen pequeña** a la izquierda (`beka-matcha.webp`) + texto a la derecha con los platos gluten-free de **La Cocinita de Mausi** (*Caesar Wrap*, *Chicken Crispy*, *Serrano Toast*), ubicación en **Urb. La Viña**, horario real (`Lun a Vie 8:00 AM–8:00 PM | Sáb 9:00 AM–11:30 AM`), sello `4.7 en Google Maps` y disparadores a *Planes* y *Mapa*.
5. **Footer Arquitectónico (`beka-footer`):** Incluye ubicación **Urb. La Viña, Valencia** y **RIF `J506708736`**.

### Utilidades ocultas bajo demanda
6. **Isla Flotante Inferior en Liquid Glass (`beka-glass-island`):** Siempre accesible en la parte inferior con cristal translúcido real (*Horarios* · *Spa* · *Planes* · *Mapa* · **Reservar ↗**).
7. **Bottom Sheet Deslizable (`beka-sheet`):** Panel táctil con 4 pestañas internas intercambiables (*Horarios*, *Spa*, *Planes*, *Mapa* con `ValenciaMap inSheet`) que se puede cerrar deslizando hacia abajo con el dedo, tocando fuera o con `Escape`.

---

## Reglas de diseño y funcionamiento a respetar
- **Respetar estrictamente el ritmo de 4 secciones intercaladas:** 2 de imagen completa (Secciones 1 y 3) y 2 normales con texto al lado e imagen pequeña (Secciones 2 y 4). No volver a agregar la sección descartada de *"Nuestra casa en El Viñedo"*.
- **Prohibido saturar el scroll principal con tablas o textos largos:** Toda utilidad densa (horarios, carta de spa, FAQs y mapa) vive oculta dentro del Bottom Sheet bajo demanda.
- **Cero recortes laterales y controles táctiles limpios:** Mantener `overflow-x: clip`, grillas con `minmax(0, 1fr)` y cero emojis o iconos cliché de IA (`Sparkles`).
