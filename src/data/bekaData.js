export const BRAND = {
  name: 'BÊKA',
  location: 'Calle Manzana 7, Local 555 · El Viñedo, Valencia',
  hoursSummary: 'Lun a Vie · 7:00 AM – 7:30 PM | Sáb · 8:30 AM – 1:00 PM',
  instagram: '@bekawellness',
  instagramUrl: 'https://www.instagram.com/bekawellness/',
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
    'Hola BÊKA Wellness, es mi primera visita y quisiera conocer los precios de clases de prueba, planes mensuales y sesiones de cabina.'
  )}`;

export const waCustomVisitUrl = (items) => {
  if (!items || items.length === 0) {
    return waFirstVisitPlansUrl();
  }
  const summary = items.join(' + ');
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hola BÊKA Wellness, me gustaría agendar esta visita combinada: ${summary}. ¿Qué horarios tienen disponibles?`
  )}`;
};

export const EXPERIENCES = [
  {
    id: 'pilates',
    title: 'Hot Pilates & Yoga Flow',
    shortLabel: 'Hot Pilates',
    meta: 'Sala climatizada · Grupos reducidos',
    atmosphere: 'Sala cálida · 50 min',
    room: 'Heat Studio',
    ctaLabel: 'Reservar clase',
    desc: 'Clases guiadas de 50 minutos en calor controlado para trabajar abdomen, glúteos, postura y movilidad sin impacto en las articulaciones.',
    practicalNote: 'Ideal para todos los niveles · Requiere medias antideslizantes.',
    image: '/images/beka-woman-pilates.webp',
    objectPosition: 'center 32%',
  },
  {
    id: 'bike',
    title: 'Power Bike',
    shortLabel: 'Power Bike',
    meta: 'Dark Room · Ciclismo indoor al ritmo musical',
    atmosphere: 'Luces bajas · 45 min',
    room: 'Dark Room',
    ctaLabel: 'Reservar bici',
    desc: 'Cuarenta y cinco minutos de cardio intenso sobre la bici con luces bajas y sonido envolvente para quemar energía y despejar la cabeza.',
    practicalNote: 'Ajustamos tu bicicleta antes de empezar si es tu primera clase.',
    image: '/images/beka-bike.webp',
    objectPosition: 'center center',
  },
  {
    id: 'club',
    title: 'Matcha Bar & Boutique',
    shortLabel: 'Matcha & Club',
    meta: 'Barra post-entreno · Activewear & Skincare',
    atmosphere: 'Terraza & Lounge · Acceso directo',
    room: 'Lounge Bar',
    ctaLabel: 'Consultar evento',
    desc: 'Barra de matcha ceremonial, café de especialidad y batidos de proteína para quedarte conversando después de clase, junto a nuestra boutique.',
    practicalNote: 'También disponible para celebraciones privadas y BÊKA Birthdays.',
    image: '/images/beka-matcha.webp',
    objectPosition: 'center center',
  },
  {
    id: 'calm',
    title: 'Cabinas de Spa & Estética',
    shortLabel: 'Spa & Cabina',
    meta: 'Atención individual · Previa cita',
    atmosphere: 'Cabina privada · 45–90 min',
    room: 'Cabina Privada',
    ctaLabel: 'Agendar cabina',
    desc: 'Cabinas individuales y silenciosas para masajes descontracturantes, drenaje linfático manual y aparatología corporal o facial.',
    practicalNote: 'Puedes agendar sesiones sueltas sin necesidad de membresía de clases.',
    image: '/images/beka-woman-calm.webp',
    objectPosition: 'center 30%',
  },
];

export const RITUAL_FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'sculpt', label: 'Moldeado & Drenaje' },
  { id: 'calm', label: 'Masajes' },
  { id: 'tech', label: 'Láser & Aparatología' },
];

export const SPA_RITUALS = [
  {
    id: 'beka-sculpt',
    name: 'Beka Sculpt',
    category: 'sculpt',
    duration: '60 min',
    detail: 'Masaje de moldeado corporal combinado con drenaje para definir contornos y bajar retención.',
  },
  {
    id: 'beka-tech',
    name: 'Beka Tech',
    category: 'tech',
    duration: '50 min',
    detail: 'Sesión con aparatología estética enfocada en firmeza, celulitis y textura de la piel.',
  },
  {
    id: 'beka-full',
    name: 'Beka Full',
    category: 'sculpt',
    duration: '90 min',
    detail: 'Nuestro protocolo más completo: une maniobras manuales, drenaje y aparatología en una sola cita.',
  },
  {
    id: 'drenaje-linfatico',
    name: 'Drenaje Linfático Manual',
    category: 'sculpt',
    duration: '60 min',
    detail: 'Técnica manual suave para desinflamar piernas y abdomen, ideal después de entrenar o viajar.',
  },
  {
    id: 'masaje-descanso',
    name: 'Masaje Descontracturante & Relax',
    category: 'calm',
    duration: '60 min',
    detail: 'Descarga muscular en espalda, cuello y hombros con aceites tibios en cabina silenciosa.',
  },
  {
    id: 'laser-nutricion',
    name: 'Láser & Consulta Nutricional',
    category: 'tech',
    duration: '45 min',
    detail: 'Evaluación personalizada, protocolos láser despigmentantes y plan de alimentación práctico.',
  },
];

export const MOOD_JOURNEYS = [
  {
    id: 'reset',
    feeling: 'Bajar revoluciones',
    duration: '1h 50m',
    recommendation: 'Yoga Flow + Masaje Descontracturante',
    summary:
      'Una clase fluida para estirar espalda y caderas, seguida de una hora de masaje en cabina privada para soltar contracturas.',
    steps: ['Yoga Flow (50 min · Calm Studio)', 'Masaje Descontracturante (60 min · Cabina)'],
  },
  {
    id: 'sculpt',
    feeling: 'Tonificar y desinflamar',
    duration: '1h 50m',
    recommendation: 'Hot Pilates + Drenaje Linfático',
    summary:
      'La combinación favorita de nuestras alumnas: trabajo muscular profundo en sala climatizada y drenaje manual al terminar.',
    steps: ['Hot Pilates (50 min · Heat Studio)', 'Drenaje Linfático Manual (60 min · Cabina)'],
  },
  {
    id: 'energy',
    feeling: 'Cardio y post-entreno',
    duration: '1h 15m',
    recommendation: 'Power Bike + Matcha o Batido Proteico',
    summary:
      'Cuarenta y cinco minutos pedaleando al ritmo de la música en el Dark Room y cierre tranquilo en la barra con tu bebida favorita.',
    steps: ['Power Bike (45 min · Dark Room)', 'Barra de Matcha & Proteína (Lounge Bar)'],
  },
  {
    id: 'glow',
    feeling: 'Solo cabina y cuidado',
    duration: '1h 30m',
    recommendation: 'Beka Full · Manual + Aparatología',
    summary:
      'Para los días en que no quieres entrenar: noventa minutos continuos en cabina trabajando moldeado, drenaje y firmeza de la piel.',
    steps: ['Beka Full (90 min · Cabina Privada)', 'Infusión o Matcha al salir de cabina'],
  },
];

export const MEMBER_VOICES = [
  {
    id: 'valentina',
    quote:
      'Fui primero por una clase suelta de Hot Pilates sin conocer a nadie y las coaches estuvieron pendientes de corregir mi postura todo el tiempo.',
    author: 'Valentina R.',
    context: 'Alumna de Hot Pilates',
  },
  {
    id: 'mariagabriela',
    quote:
      'Me da mucha tranquilidad que sea exclusivo para mujeres. Estaciono frente a la puerta en El Viñedo, entreno a las 7 AM y salgo lista con mi café.',
    author: 'María Gabriela S.',
    context: 'Alumna de Power Bike',
  },
  {
    id: 'andrea',
    quote:
      'Agendé un drenaje linfático sin ser miembro fija del gimnasio y la atención en cabina fue impecable. Ahora combino Pilates y spa cada semana.',
    author: 'Andrea M.',
    context: 'Clienta de Cabina & Sculpt',
  },
];

export const FIRST_VISIT_FAQS = [
  {
    id: 'planes',
    question: '¿Puedo ir a una clase de prueba o pagar sesiones sueltas?',
    answer:
      'Sí. No necesitas inscripción anual para empezar. Puedes reservar una clase individual para probar, elegir paquetes mensuales según cuántas veces entrenes por semana, o agendar tratamientos de cabina por sesión.',
  },
  {
    id: 'que-llevar',
    question: '¿Qué debo llevar en mi primera visita?',
    answer:
      'Solo ropa deportiva cómoda. Para Hot Pilates es obligatorio usar medias antideslizantes por higiene y agarre (si no tienes, puedes comprarlas en nuestra boutique al llegar). En la barra tenemos agua, café, matcha y batidos.',
  },
  {
    id: 'estacionamiento',
    question: '¿Tienen estacionamiento y dónde cambiarse?',
    answer:
      'Sí. Contamos con puesto de estacionamiento frente a la casa en la Calle Manzana 7 de El Viñedo, entrada con control de acceso privado y baños cómodos para cambiarte antes o después de tu clase.',
  },
  {
    id: 'como-reservar',
    question: '¿Reservo por SimplyBook o por WhatsApp?',
    answer:
      'Si ya tienes tu paquete activo y quieres apartar tu cupo rápido, usa SimplyBook. Si es tu primera vez, quieres consultar precios actuales o deseas combinar clase + spa, escríbenos directo por WhatsApp y te guiamos.',
  },
];

export const SCHEDULE_DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

export const getTodayScheduleDay = () => {
  const jsDay = new Date().getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const map = { 1: 'Lun', 2: 'Mar', 3: 'Mié', 4: 'Jue', 5: 'Vie', 6: 'Sáb' };
  return map[jsDay] || 'Lun';
};

export const SCHEDULE = {
  Lun: [
    { time: '07:00 AM', name: 'Power Bike', room: 'Dark Room' },
    { time: '08:30 AM', name: 'Hot Pilates', room: 'Heat Studio' },
    { time: '10:00 AM', name: 'Funcional', room: 'Main Studio' },
    { time: '05:30 PM', name: 'Hot Pilates', room: 'Heat Studio' },
    { time: '06:45 PM', name: 'Power Bike', room: 'Dark Room' },
  ],
  Mar: [
    { time: '07:30 AM', name: 'Yoga Flow', room: 'Calm Studio' },
    { time: '09:00 AM', name: 'Funcional', room: 'Main Studio' },
    { time: '05:00 PM', name: 'Power Bike', room: 'Dark Room' },
    { time: '06:30 PM', name: 'Hot Pilates', room: 'Heat Studio' },
  ],
  Mié: [
    { time: '07:00 AM', name: 'Hot Pilates', room: 'Heat Studio' },
    { time: '08:30 AM', name: 'Power Bike', room: 'Dark Room' },
    { time: '10:00 AM', name: 'Yoga Flow', room: 'Calm Studio' },
    { time: '05:30 PM', name: 'Funcional', room: 'Main Studio' },
    { time: '06:45 PM', name: 'Hot Pilates', room: 'Heat Studio' },
  ],
  Jue: [
    { time: '07:30 AM', name: 'Power Bike', room: 'Dark Room' },
    { time: '09:00 AM', name: 'Hot Pilates', room: 'Heat Studio' },
    { time: '05:30 PM', name: 'Yoga Flow', room: 'Calm Studio' },
    { time: '06:45 PM', name: 'Funcional', room: 'Main Studio' },
  ],
  Vie: [
    { time: '07:00 AM', name: 'Hot Pilates', room: 'Heat Studio' },
    { time: '08:30 AM', name: 'Power Bike', room: 'Dark Room' },
    { time: '10:00 AM', name: 'Funcional', room: 'Main Studio' },
    { time: '05:00 PM', name: 'Power Bike Sunset', room: 'Dark Room' },
  ],
  Sáb: [
    { time: '09:00 AM', name: 'Hot Pilates', room: 'Heat Studio' },
    { time: '10:30 AM', name: 'Power Bike', room: 'Dark Room' },
    { time: '11:45 AM', name: 'Matcha & Social Club', room: 'Lounge Bar' },
  ],
};

export const HOUSE_GALLERY = [
  {
    id: 'interior',
    src: '/images/beka-interior-real.webp',
    alt: 'Interior real de entrenamiento de BÊKA Wellness Oasis en Valencia',
    caption: 'Sala principal de entrenamiento · Equipamiento Lycan e iluminación lineal',
    aspect: 'landscape',
  },
  {
    id: 'facade',
    src: '/images/beka-facade.webp',
    alt: 'Fachada arquitectónica de BÊKA Wellness Oasis y su equipo en Valencia',
    caption: 'Fachada BÊKA House · Calle Manzana 7, El Viñedo (con estacionamiento)',
    aspect: 'portrait',
  },
  {
    id: 'community',
    src: '/images/beka-community.webp',
    alt: 'Comunidad real de alumnas celebrando dentro de BÊKA Wellness',
    caption: 'Comunidad Only for Her · Clases grupales & BÊKA Birthdays',
    aspect: 'portrait',
  },
];
