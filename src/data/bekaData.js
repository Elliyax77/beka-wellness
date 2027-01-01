export const BRAND = {
  name: 'BÊKA',
  tagline: 'only for her',
  rif: 'J506708736',
  location: 'Urb. La Viña, Valencia',
  locationRef: 'Al lado de Búnker, frente a FICAMM (antigua Enoteca)',
  hoursSummary: 'Lun a Vie · 8:00 AM – 8:00 PM | Sáb · 9:00 AM – 11:30 AM',
  instagram: '@bekawellness',
  followers: '12,1 mil',
  instagramUrl: 'https://www.instagram.com/bekawellness/',
  whatsappUrl: 'https://wa.me/message/225UJ3RAVJOZK1',
  whatsappNumber: '584127886263',
  phoneDisplay: '0412-7886263',
  rating: '4.7',
  bookingUrl: 'https://bekawellness.simplybook.me/',
  mapsUrl:
    'https://www.google.com/maps/place/Beka+Wellness+Oasis/@10.2147802,-68.0164292,17z/data=!3m1!4b1!4m6!3m5!1s0x8e805d91524306b3:0x83ff7447c65e32f4!8m2!3d10.2147802!4d-68.0164292!16s%2Fg%2F11xykjs863',
};

export const waBookingUrl = (subject) =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hola BÊKA Wellness, quiero reservar ${subject}. ¿Me confirman disponibilidad?`
  )}`;

export const waFirstVisitPlansUrl = () =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Hola BÊKA Wellness, quiero información sobre los planes (The Luxe, Pilates Girl, Power Bike y Funcionales) y horarios disponibles.'
  )}`;

export const EXPERIENCES = [
  {
    id: 'pilates',
    title: 'Pilates Reformer & Hot Pilates',
    shortLabel: 'Pilates',
    meta: 'Turnos A.M. y P.M. · Lun a Sáb',
    atmosphere: 'Reformer & Hot · 60 min',
    room: 'Pilates Studio',
    ctaLabel: 'Reservar Pilates',
    desc: 'Clases de Pilates Reformer y Hot Pilates en grupos guiados de lunes a sábado con nuestras coaches Vanessa Torres (A.M.) y Yasmira Rojas (P.M.).',
    practicalNote: 'Reformer y Hot Pilates disponibles mañana y tarde · También los sábados.',
    image: '/images/beka-woman-pilates.webp',
    objectPosition: 'center 32%',
  },
  {
    id: 'bike',
    title: 'Power Beka & Funcionales',
    shortLabel: 'Power Bike',
    meta: 'Power Bike & Functional Training · Lun a Sáb',
    atmosphere: 'Power Bike · 60 min',
    room: 'Power Room',
    ctaLabel: 'Reservar Power Bike',
    desc: 'Sesiones de ciclismo indoor de alta energía (Power Beka) y entrenamiento funcional para mujeres, junto a nuestras instructoras.',
    practicalNote: 'Turnos A.M. (8–11 AM), P.M. (5–7 PM) y sábados a las 10:00 AM.',
    image: '/images/beka-bike.webp',
    objectPosition: 'center center',
  },
  {
    id: 'club',
    title: 'Coffee Shop & Boutique Athleisure',
    shortLabel: 'Coffee Shop',
    meta: 'Opciones gluten-free · Línea athleisure',
    atmosphere: 'Coffee Shop · Post-entreno',
    room: 'Coffee Shop',
    ctaLabel: 'Consultar menú',
    desc: 'Quédate después de clase con cafés, matcha y desayunos 100% libres de gluten junto a La Cocinita de Mausi, además de nuestra boutique athleisure.',
    practicalNote: 'Caesar Wrap · Chicken Crispy en casabe · Serrano Toast.',
    image: '/images/beka-matcha.webp',
    objectPosition: 'center center',
  },
  {
    id: 'calm',
    title: 'Skincare, Nails, Masajes & Láser',
    shortLabel: 'Spa & Estética',
    meta: 'Self-care & Body Goals · Incluido en The Luxe',
    atmosphere: 'Cabinas privadas · Cita previa',
    room: 'Spa & Estética',
    ctaLabel: 'Agendar cabina',
    desc: 'Todo tu cuidado en el mismo lugar: masajes, drenaje linfático, skincare, uñas y tratamientos láser en un espacio exclusivo para mujeres.',
    practicalNote: 'Incluido en el plan integral The Luxe (175€) o por cita individual.',
    image: '/images/beka-woman-calm.webp',
    objectPosition: 'center 30%',
  },
];

export const COFFEE_HIGHLIGHTS = [
  {
    name: 'Caesar Wrap',
    detail: 'Pan pita 100% libre de gluten (La Cocinita de Mausi), ensalada césar con yogur y crotones gluten free.',
  },
  {
    name: 'Chicken Crispy',
    detail: 'Panini gluten free (Mausi), pollo crispy empanizado en casabe, mozzarella de búfala, rúcula y tomate.',
  },
  {
    name: 'Serrano Toast',
    detail: 'Mozzarella de búfala, tomate seco, rúcula, pesto y jamón serrano en pan de masa madre (clásico o gluten free).',
  },
];

export const PLANS = [
  {
    id: 'the-luxe',
    name: 'The Luxe',
    price: '175€',
    cadence: 'Mensual · Plan integral',
    summary: 'Entrenamiento completo y cuidado personal todo en un mismo plan.',
    includes: [
      'Gym + Pilates + Power Bike',
      'Skincare + Nails',
      'Masajes + Láser',
    ],
    badge: 'Más completo',
  },
  {
    id: 'pilates-girl',
    name: 'Pilates Girl',
    price: 'Consultar',
    cadence: 'Mensual · Pilates Reformer & Hot Pilates',
    summary: 'Acceso a nuestras clases de Pilates Reformer y Hot Pilates en turnos A.M., P.M. y sábado.',
    includes: [
      'Reformer & Hot Pilates guiados',
      'Planes trimestrales y semestrales disponibles',
    ],
    badge: null,
  },
];

export const RITUAL_FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'sculpt', label: 'Moldeado & Drenaje' },
  { id: 'calm', label: 'Masajes' },
  { id: 'tech', label: 'Skincare & Láser' },
];

export const SPA_RITUALS = [
  {
    id: 'beka-sculpt',
    name: 'Beka Sculpt',
    category: 'sculpt',
    duration: '60 min',
    detail: 'Moldeado corporal combinado con drenaje para definir contornos y bajar retención.',
  },
  {
    id: 'beka-tech',
    name: 'Beka Tech',
    category: 'tech',
    duration: '50 min',
    detail: 'Aparatología estética enfocada en firmeza y textura de la piel.',
  },
  {
    id: 'beka-full',
    name: 'Beka Full',
    category: 'sculpt',
    duration: '90 min',
    detail: 'Protocolo completo que une maniobras manuales, drenaje y aparatología en una cita.',
  },
  {
    id: 'drenaje-linfatico',
    name: 'Drenaje Linfático Manual',
    category: 'sculpt',
    duration: '60 min',
    detail: 'Técnica manual suave para desinflamar piernas y abdomen.',
  },
  {
    id: 'masaje-descanso',
    name: 'Masajes & Descanso',
    category: 'calm',
    duration: '60 min',
    detail: 'Descarga muscular en espalda, cuello y hombros en cabina privada.',
  },
  {
    id: 'laser-skincare',
    name: 'Láser, Skincare & Nails',
    category: 'tech',
    duration: '45–60 min',
    detail: 'Servicios de cuidado facial, uñas y láser (también incluidos en el plan The Luxe).',
  },
];

export const MEMBER_VOICES = [
  {
    id: 'valentina',
    quote:
      'Las coaches Vanessa y Yasmira siempre están pendientes de la postura en Reformer y Hot Pilates. El ambiente solo para chicas se siente súper cómodo.',
    author: 'Valentina R.',
    context: 'Pilates Girl',
  },
  {
    id: 'mariagabriela',
    quote:
      'En Urb. La Viña queda facilísimo llegar (al lado de Búnker). Salgo de Power Bike y me quedo por un café y un Caesar Wrap libre de gluten.',
    author: 'María Gabriela S.',
    context: 'Power Beka',
  },
  {
    id: 'andrea',
    quote:
      'Con The Luxe tengo todo en un mismo sitio: entreno, me hago uñas, skincare, masajes y láser sin perder tiempo cruzando la ciudad.',
    author: 'Andrea M.',
    context: 'Plan The Luxe',
  },
];

export const FIRST_VISIT_FAQS = [
  {
    id: 'planes',
    question: '¿Qué planes tienen y qué incluye The Luxe?',
    answer:
      'Nuestro plan más completo es The Luxe (175€/mes): incluye Gym + Pilates + Power Bike, Skincare + Nails, y Masajes + Láser. También contamos con el plan Pilates Girl y modalidades trimestrales y semestrales (con opción en divisas y en cuotas en temporadas de promo).',
  },
  {
    id: 'ubicacion',
    question: '¿Dónde queda exactamente BÊKA en Valencia?',
    answer:
      'Estamos en Urb. La Viña, Valencia — al lado de Búnker, frente a FICAMM (antigua Enoteca). Puedes abrir la ruta exacta desde la pestaña Mapa o directo en Google Maps.',
  },
  {
    id: 'horarios-clases',
    question: '¿Qué disciplinas hay y en qué horarios?',
    answer:
      'Tenemos Pilates Reformer, Hot Pilates, Power Bike (Power Beka) y Funcionales. Pilates corre de lunes a viernes (8:00 AM–12:00 M y 4:00 PM–8:00 PM) y sábados (9:00 AM y 10:30 AM). Power Bike corre 8:00–11:00 AM, 5:00–7:00 PM y sábados 10:00 AM.',
  },
  {
    id: 'como-reservar',
    question: '¿Cómo consulto precios individuales o aparto mi cupo?',
    answer:
      'Escríbenos directo por WhatsApp para conocer las tarifas actuales de cada plan, clases individuales, Nails, Skincare o Coffee Shop, y confirmar tu cupo.',
  },
];

export const SCHEDULE_DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

export const getTodayScheduleDay = () => {
  const jsDay = new Date().getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const map = { 1: 'Lun', 2: 'Mar', 3: 'Mié', 4: 'Jue', 5: 'Vie', 6: 'Sáb' };
  return map[jsDay] || 'Lun';
};

// Verified exact weekday & Saturday timetable from @bekawellness 'información' highlight
const WEEKDAY_CLASSES = [
  { time: '08:00 AM', name: 'Pilates Reformer', room: 'Coach Vanessa Torres' },
  { time: '08:00 AM', name: 'Power Bike', room: 'Power Beka' },
  { time: '09:00 AM', name: 'Pilates Reformer', room: 'Coach Vanessa Torres' },
  { time: '09:00 AM', name: 'Power Bike', room: 'Power Beka' },
  { time: '10:00 AM', name: 'Hot Pilates', room: 'Coach Vanessa Torres' },
  { time: '10:00 AM', name: 'Power Bike', room: 'Power Beka' },
  { time: '11:00 AM', name: 'Hot Pilates', room: 'Coach Vanessa Torres' },
  { time: '04:00 PM', name: 'Pilates Reformer', room: 'Coach Yasmira Rojas' },
  { time: '05:00 PM', name: 'Pilates Reformer', room: 'Coach Yasmira Rojas' },
  { time: '05:00 PM', name: 'Power Bike', room: 'Power Beka' },
  { time: '06:00 PM', name: 'Hot Pilates', room: 'Coach Yasmira Rojas' },
  { time: '06:00 PM', name: 'Power Bike', room: 'Power Beka' },
  { time: '07:00 PM', name: 'Hot Pilates', room: 'Coach Yasmira Rojas' },
];

export const SCHEDULE = {
  Lun: WEEKDAY_CLASSES,
  Mar: WEEKDAY_CLASSES,
  Mié: WEEKDAY_CLASSES,
  Jue: WEEKDAY_CLASSES,
  Vie: WEEKDAY_CLASSES,
  Sáb: [
    { time: '09:00 AM', name: 'Pilates Reformer', room: 'Pilates Girl' },
    { time: '10:00 AM', name: 'Power Bike', room: 'Power Beka' },
    { time: '10:30 AM', name: 'Hot Pilates', room: 'Pilates Girl' },
  ],
};
