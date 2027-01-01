import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  animate,
  useReducedMotion,
} from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  Instagram,
  Plus,
  Minus,
  Clock,
  Calendar,
  MapPin,
  Star,
} from 'lucide-react';
import BekaWordmark from './components/BekaWordmark';
import ValenciaMap from './components/ValenciaMap';
import {
  BRAND,
  EXPERIENCES,
  PLANS,
  RITUAL_FILTERS,
  SPA_RITUALS,
  MEMBER_VOICES,
  FIRST_VISIT_FAQS,
  SCHEDULE_DAYS,
  SCHEDULE,
  getTodayScheduleDay,
  waBookingUrl,
  waFirstVisitPlansUrl,
} from './data/bekaData';
import './App.css';

const STUDIO_DISCIPLINES = EXPERIENCES.filter((e) => e.id === 'pilates' || e.id === 'bike');
const CALM_FRAME = EXPERIENCES.find((e) => e.id === 'calm') || EXPERIENCES[3];
const CLUB_FRAME = EXPERIENCES.find((e) => e.id === 'club') || EXPERIENCES[2];

const SHEET_TABS = [
  { id: 'horarios', label: 'Horarios' },
  { id: 'spa', label: 'Spa' },
  { id: 'planes', label: 'Planes' },
  { id: 'mapa', label: 'Mapa' },
];

export default function App() {
  const todayDay = useMemo(() => getTodayScheduleDay(), []);
  const shouldReduceMotion = useReducedMotion();

  const [navSolid, setNavSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Small compact image switcher in Section 2 (Normal 1: Text + Small Image)
  const [activeStudioId, setActiveStudioId] = useState(STUDIO_DISCIPLINES[0].id);

  // Hidden On-Demand Sheet ('horarios' | 'spa' | 'planes' | 'mapa' | null)
  const [activeSheet, setActiveSheet] = useState(null);
  const [activeDay, setActiveDay] = useState(todayDay);
  const [ritualFilter, setRitualFilter] = useState('all');
  const [openFaqId, setOpenFaqId] = useState(FIRST_VISIT_FAQS[0].id);

  const heroRef = useRef(null);
  const sheetY = useMotionValue(0);
  const backdropOpacity = useTransform(sheetY, [0, 340], [1, 0]);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroPhotoY = useTransform(
    heroProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['0%', '10%']
  );

  // Preload the second discipline photo during idle time so switching is instant
  useEffect(() => {
    const preload = () => {
      STUDIO_DISCIPLINES.forEach((d) => {
        const img = new Image();
        img.src = d.image;
      });
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload);
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preload, 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll & bind Escape when utility sheet is open
  useEffect(() => {
    if (!activeSheet) return undefined;
    sheetY.set(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveSheet(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeSheet, sheetY]);

  const openUtility = (tabId) => {
    setMenuOpen(false);
    setActiveSheet(tabId);
  };

  const handleSheetDragEnd = (_event, info) => {
    if (info.offset.y > 110 || info.velocity.y > 480) {
      setActiveSheet(null);
    } else {
      animate(sheetY, 0, {
        type: 'spring',
        duration: 0.38,
        bounce: 0.12,
        velocity: info.velocity.y,
      });
    }
  };

  const activeStudio =
    STUDIO_DISCIPLINES.find((d) => d.id === activeStudioId) || STUDIO_DISCIPLINES[0];

  const filteredRituals = useMemo(() => {
    if (ritualFilter === 'all') return SPA_RITUALS;
    return SPA_RITUALS.filter((r) => r.category === ritualFilter);
  }, [ritualFilter]);

  const dayClasses = SCHEDULE[activeDay] || [];

  const groupedDayClasses = useMemo(() => {
    const groups = [
      { id: 'Power Beka', title: 'Power Beka', subtitle: 'Power Bike', items: [] },
      { id: 'Pilates Reformer', title: 'Pilates Reformer', subtitle: 'Pilates Girl', items: [] },
      { id: 'Hot Pilates', title: 'Hot Pilates', subtitle: 'Pilates Girl', items: [] },
    ];
    dayClasses.forEach((cls) => {
      const targetKey = cls.name === 'Power Bike' ? 'Power Beka' : cls.name;
      const group = groups.find((g) => g.id === targetKey);
      if (group) group.items.push(cls);
    });
    return groups.filter((g) => g.items.length > 0);
  }, [dayClasses]);

  return (
    <div className="beka-page">
      {/* Minimal Cinematic Top Bar */}
      <header className={`beka-header ${navSolid || menuOpen ? 'is-solid' : ''}`}>
        <div className="wrap beka-header-inner">
          <nav className="beka-nav-side" aria-label="Secciones y paneles">
            <a href="#entrenamiento" className="beka-nav-item">
              Clases
            </a>
            <button
              type="button"
              className="beka-nav-item"
              onClick={() => openUtility('spa')}
            >
              Menú Spa
            </button>
          </nav>

          <button
            type="button"
            className="beka-menu-toggle"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <a href="#inicio" className="beka-center-logo" aria-label="BÊKA Wellness Oasis">
            <BekaWordmark />
          </a>

          <nav className="beka-nav-side is-right" aria-label="Horarios, planes y ubicación">
            <button
              type="button"
              className="beka-nav-item"
              onClick={() => openUtility('horarios')}
            >
              Horarios
            </button>
            <button
              type="button"
              className="beka-nav-item"
              onClick={() => openUtility('planes')}
            >
              Primera Visita
            </button>
          </nav>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="beka-ig-mobile"
            aria-label="Instagram de BÊKA Wellness"
          >
            <Instagram size={19} />
          </a>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="beka-drawer"
              initial={{ opacity: 0, transform: 'translateY(-10px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={{ opacity: 0, transform: 'translateY(-8px)' }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="wrap beka-drawer-links">
                <button type="button" onClick={() => openUtility('horarios')}>
                  <span>Horarios de clases ({todayDay})</span>
                  <Calendar size={16} />
                </button>
                <button type="button" onClick={() => openUtility('spa')}>
                  <span>Menú de Spa & Cabina</span>
                  <ArrowUpRight size={16} />
                </button>
                <button type="button" onClick={() => openUtility('planes')}>
                  <span>Primera Visita, Planes & Dudas</span>
                  <ArrowUpRight size={16} />
                </button>
                <button type="button" onClick={() => openUtility('mapa')}>
                  <span>Ubicación · La Viña</span>
                  <MapPin size={16} />
                </button>
                <a href="#entrenamiento" onClick={() => setMenuOpen(false)}>
                  <span>Pilates & Power Bike</span>
                </a>
                <a href="#club" onClick={() => setMenuOpen(false)}>
                  <span>Coffee Shop & Boutique</span>
                </a>

                <a
                  href={waFirstVisitPlansUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="beka-drawer-cta"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>Reservar por WhatsApp</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ====================================================================
            SECCIÓN 1 — COMPLETA (IMAGEN A PANTALLA COMPLETA): HERO
            ==================================================================== */}
        <section id="inicio" ref={heroRef} className="beka-hero">
          <div className="beka-hero-stage">
            <motion.img
              src="/images/beka-hero-cinema.webp"
              alt="Mujer respirando en calma dentro de BÊKA Wellness en Valencia"
              className="beka-hero-photo"
              style={{ y: heroPhotoY }}
              fetchPriority="high"
              decoding="async"
            />
            <div className="beka-hero-veil" aria-hidden="true" />

            <div className="wrap beka-hero-overlay">
              <motion.h1
                className="beka-hero-display"
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, transform: 'translateY(18px)' }
                }
                animate={{ opacity: 1, transform: 'translateY(0px)' }}
                transition={{ duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
              >
                <span>APAGA</span>
                <span>EL RUIDO.</span>
                <span className="is-accent">VUELVE A TI.</span>
              </motion.h1>

              <motion.p
                className="beka-hero-caption"
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, transform: 'translateY(10px)' }
                }
                animate={{ opacity: 1, transform: 'translateY(0px)' }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
              >
                only for her · Urb. La Viña, Valencia · {BRAND.followers} en {BRAND.instagram}
              </motion.p>

              <motion.div
                className="beka-hero-actions"
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, transform: 'translateY(12px)' }
                }
                animate={{ opacity: 1, transform: 'translateY(0px)' }}
                transition={{ duration: 0.7, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
              >
                <a
                  href={waFirstVisitPlansUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="beka-hero-primary"
                >
                  <span>Reservar primera visita</span>
                  <span className="beka-hero-primary-orb" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </a>

                <button
                  type="button"
                  className="beka-hero-glass-btn"
                  onClick={() => openUtility('horarios')}
                >
                  <span>Ver horarios</span>
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECCIÓN 2 — NORMAL (TEXTO AL LADO + IMAGEN PEQUEÑA): ENTRENAMIENTO
            ==================================================================== */}
        <section id="entrenamiento" className="beka-editorial-sec is-dark">
          <div className="wrap beka-editorial-grid">
            <div className="beka-editorial-copy">
              <h2 className="beka-editorial-title">
                Salas pensadas para entrenar fuerte y salir con la mente ligera.
              </h2>
              <p className="beka-editorial-lead">
                Exclusivo para mujeres en Urb. La Viña: Pilates Reformer, Hot Pilates, Power Bike y
                Funcionales con atención cercana en cada turno.
              </p>

              <div className="beka-inline-tabs" role="tablist" aria-label="Elegir disciplina">
                {STUDIO_DISCIPLINES.map((disc) => {
                  const isActive = disc.id === activeStudio.id;
                  return (
                    <button
                      key={disc.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`beka-inline-tab ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveStudioId(disc.id)}
                    >
                      {disc.shortLabel}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeStudio.id}
                  className="beka-discipline-detail"
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }
                  }
                  animate={{ opacity: 1, transform: 'translateY(0px)' }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'translateY(-4px)' }
                  }
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                >
                  <p className="beka-discipline-text">{activeStudio.desc}</p>
                  <span className="beka-discipline-note tabular">{activeStudio.practicalNote}</span>
                </motion.div>
              </AnimatePresence>

              <div className="beka-editorial-actions">
                <button
                  type="button"
                  className="beka-pill-wine"
                  onClick={() => openUtility('horarios')}
                >
                  <span>Ver horarios ({todayDay})</span>
                </button>

                <a
                  href={waBookingUrl(activeStudio.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="beka-pill-outline-dark"
                >
                  <span>{activeStudio.ctaLabel}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="beka-small-media-col">
              <div className="beka-small-frame">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={activeStudio.id}
                    src={activeStudio.image}
                    alt={activeStudio.title}
                    style={{ objectPosition: activeStudio.objectPosition }}
                    loading="lazy"
                    decoding="async"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.03, filter: 'blur(4px)' }
                    }
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.98, filter: 'blur(3px)' }
                    }
                    transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  />
                </AnimatePresence>
                <span className="beka-small-badge tabular">{activeStudio.atmosphere}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECCIÓN 3 — COMPLETA (IMAGEN A PANTALLA COMPLETA): CABINAS & SPA
            ==================================================================== */}
        <section id="spa" className="beka-billboard">
          <img
            src={CALM_FRAME.image}
            alt={CALM_FRAME.title}
            className="beka-billboard-bg"
            style={{ objectPosition: CALM_FRAME.objectPosition }}
            loading="lazy"
            decoding="async"
          />
          <div className="beka-billboard-veil" aria-hidden="true" />

          <div className="wrap beka-billboard-inner">
            <div className="beka-billboard-body">
              <div className="beka-billboard-copy">
                <h2 className="beka-billboard-title">Skincare, Nails, Masajes y Láser.</h2>
                <p className="beka-billboard-desc">
                  Self-care y body goals en el mismo lugar — incluido en nuestro plan integral The
                  Luxe (175€) o disponible por cita individual.
                </p>

                <div className="beka-billboard-actions">
                  <button
                    type="button"
                    className="beka-pill-wine"
                    onClick={() => openUtility('spa')}
                  >
                    <span>Ver tratamientos de cabina</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <a
                    href={waBookingUrl('una cita en cabina de Spa')}
                    target="_blank"
                    rel="noreferrer"
                    className="beka-pill-glass"
                  >
                    <span>Agendar directo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECCIÓN 4 — NORMAL (IMAGEN PEQUEÑA + TEXTO AL LADO): MATCHA & VISITA
            ==================================================================== */}
        <section id="club" className="beka-editorial-sec is-travertine">
          <div className="wrap beka-editorial-grid is-reversed">
            <div className="beka-small-media-col is-left">
              <div className="beka-small-frame is-light">
                <img
                  src={CLUB_FRAME.image}
                  alt={CLUB_FRAME.title}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="beka-editorial-copy">
              <h2 className="beka-editorial-title">
                Coffee Shop & Boutique athleisure.
              </h2>
              <p className="beka-editorial-lead">
                Después de clase quédate con opciones 100% libres de gluten junto a La Cocinita de
                Mausi (Caesar Wrap, Chicken Crispy en casabe y Serrano Toast) y nuestra línea
                athleisure.
              </p>

              <div className="beka-visit-facts tabular">
                <div className="beka-fact-line">
                  <strong>Ubicación</strong>
                  <span>{BRAND.location} · {BRAND.locationRef}</span>
                </div>
                <div className="beka-fact-line">
                  <strong>Horario</strong>
                  <span>{BRAND.hoursSummary}</span>
                </div>
                <div className="beka-fact-line">
                  <strong>Reseñas</strong>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="beka-fact-rating"
                  >
                    <Star size={13} fill="currentColor" strokeWidth={1.5} />
                    <span>{BRAND.rating} en Google Maps · Ver opiniones</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <div className="beka-editorial-actions">
                <button
                  type="button"
                  className="beka-pill-wine"
                  onClick={() => openUtility('planes')}
                >
                  <span>Planes & The Luxe (175€)</span>
                </button>

                <button
                  type="button"
                  className="beka-pill-outline-light"
                  onClick={() => openUtility('mapa')}
                >
                  <MapPin size={15} />
                  <span>Ver mapa de La Viña</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Architectural Closing Footer */}
      <footer className="beka-footer">
        <div className="wrap beka-footer-top">
          <BekaWordmark className="is-large" showSub />

          <div className="beka-footer-actions">
            <a
              href={waFirstVisitPlansUrl()}
              target="_blank"
              rel="noreferrer"
              className="beka-footer-btn"
            >
              <span>Escribir por WhatsApp</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="beka-footer-ghost"
            >
              <Instagram size={16} />
              <span>{BRAND.instagram}</span>
            </a>
          </div>
        </div>

        <div className="wrap beka-footer-bottom">
          <span>
            {BRAND.location} · RIF {BRAND.rif} · {BRAND.tagline}
          </span>
          <span>
            Concepto digital por{' '}
            <a href="https://unleash-ia.vercel.app/" target="_blank" rel="noreferrer">
              Unleash AI
            </a>
          </span>
        </div>
      </footer>

      {/* PERSISTENT LIQUID GLASS FLOATING ISLAND (Opens Hidden Sheets On Demand!) */}
      <aside className="beka-glass-island" aria-label="Barra rápida de utilidades">
        <nav className="beka-island-nav" aria-label="Abrir paneles rápidos">
          <button
            type="button"
            className={`beka-island-link ${activeSheet === 'horarios' ? 'is-current' : ''}`}
            onClick={() => setActiveSheet((curr) => (curr === 'horarios' ? null : 'horarios'))}
          >
            Horarios
          </button>

          <button
            type="button"
            className={`beka-island-link ${activeSheet === 'spa' ? 'is-current' : ''}`}
            onClick={() => setActiveSheet((curr) => (curr === 'spa' ? null : 'spa'))}
          >
            Spa
          </button>

          <button
            type="button"
            className={`beka-island-link ${activeSheet === 'planes' ? 'is-current' : ''}`}
            onClick={() => setActiveSheet((curr) => (curr === 'planes' ? null : 'planes'))}
          >
            Planes
          </button>

          <button
            type="button"
            className={`beka-island-link ${activeSheet === 'mapa' ? 'is-current' : ''}`}
            onClick={() => setActiveSheet((curr) => (curr === 'mapa' ? null : 'mapa'))}
          >
            Mapa
          </button>

          <a
            href={waFirstVisitPlansUrl()}
            target="_blank"
            rel="noreferrer"
            className="beka-island-cta"
          >
            <span>Reservar</span>
            <ArrowUpRight size={13} />
          </a>
        </nav>
      </aside>

      {/* ON-DEMAND SWIPEABLE LIQUID GLASS BOTTOM SHEET (Horarios | Spa | Planes | Mapa) */}
      <AnimatePresence>
        {activeSheet && (
          <div className="beka-sheet-root" role="dialog" aria-modal="true">
            <motion.div
              className="beka-sheet-backdrop"
              style={{ opacity: backdropOpacity }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setActiveSheet(null)}
            />

            <motion.div
              className="beka-sheet"
              style={{ y: sheetY }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.05, bottom: 0.35 }}
              dragMomentum={false}
              onDragEnd={handleSheetDragEnd}
              initial={shouldReduceMotion ? { opacity: 0 } : { transform: 'translateY(100%)' }}
              animate={shouldReduceMotion ? { opacity: 1 } : { transform: 'translateY(0%)' }}
              exit={shouldReduceMotion ? { opacity: 0 } : { transform: 'translateY(100%)' }}
              transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
            >
              <div className="beka-sheet-grab" aria-hidden="true">
                <span className="beka-sheet-handle" />
              </div>

              <div className="beka-sheet-header" onPointerDown={(e) => e.stopPropagation()}>
                <div className="beka-sheet-tabs" role="tablist" aria-label="Cambiar panel">
                  {SHEET_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSheet === tab.id}
                      className={`beka-sheet-tab ${activeSheet === tab.id ? 'is-active' : ''}`}
                      onClick={() => setActiveSheet(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="beka-sheet-close"
                  onClick={() => setActiveSheet(null)}
                  aria-label="Cerrar panel"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="beka-sheet-scroll" onPointerDown={(e) => e.stopPropagation()}>
                {/* TAB 1: HORARIOS DE CLASES */}
                {activeSheet === 'horarios' && (
                  <div className="beka-sheet-pane">
                    <div className="beka-pane-intro">
                      <h3>Horarios de clases</h3>
                      <p>
                        Abierto de lunes a sábado. El punto marca el día de hoy ({todayDay}).
                      </p>
                    </div>

                    <div className="beka-day-strip" role="tablist" aria-label="Seleccionar día">
                      {SCHEDULE_DAYS.map((day) => {
                        const isToday = day === todayDay;
                        return (
                          <button
                            key={day}
                            type="button"
                            role="tab"
                            aria-selected={activeDay === day}
                            className={`beka-day-pill ${activeDay === day ? 'is-active' : ''}`}
                            onClick={() => setActiveDay(day)}
                          >
                            <span>{day}</span>
                            {isToday && <span className="beka-today-dot" title="Hoy" />}
                          </button>
                        );
                      })}
                    </div>

                    <div className="beka-sched-groups">
                      {groupedDayClasses.map((group) => (
                        <section key={group.id} className="beka-sched-group">
                          <div className="beka-sched-group-head">
                            <h4>{group.title}</h4>
                            <span className="beka-sched-group-meta tabular">
                              {group.subtitle} · {group.items.length}{' '}
                              {group.items.length === 1 ? 'turno' : 'turnos'}
                            </span>
                          </div>

                          <div className="beka-sheet-list">
                            {group.items.map((cls) => (
                              <div
                                key={`${group.id}-${activeDay}-${cls.time}`}
                                className="beka-sheet-row"
                              >
                                <div className="beka-sheet-row-info">
                                  <strong className="beka-sched-slot-time tabular">
                                    {cls.time}
                                  </strong>
                                  <span className="beka-sched-slot-coach">
                                    {cls.room === group.subtitle ? cls.name : cls.room}
                                  </span>
                                </div>

                                <a
                                  href={waBookingUrl(`${cls.name} el ${activeDay} a las ${cls.time}`)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="beka-sheet-action"
                                >
                                  <span>Reservar</span>
                                  <ArrowUpRight size={14} />
                                </a>
                              </div>
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>

                    <div className="beka-sheet-foot">
                      <span>¿Ya tienes paquete activo?</span>
                      <a
                        href={BRAND.bookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="beka-simplybook-link"
                      >
                        <span>Apartar cupo en SimplyBook</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                )}

                {/* TAB 2: MENÚ DE SPA & CABINA */}
                {activeSheet === 'spa' && (
                  <div className="beka-sheet-pane">
                    <div className="beka-pane-intro">
                      <h3>Cabinas & aparatología estética</h3>
                      <p>
                        Sesiones sueltas o paquetes personalizados, sin necesidad de membresía de
                        clases.
                      </p>
                    </div>

                    <div
                      className="beka-ritual-filters"
                      role="tablist"
                      aria-label="Filtrar tratamientos"
                    >
                      {RITUAL_FILTERS.map((flt) => (
                        <button
                          key={flt.id}
                          type="button"
                          role="tab"
                          aria-selected={ritualFilter === flt.id}
                          className={`beka-filter-chip ${
                            ritualFilter === flt.id ? 'is-active' : ''
                          }`}
                          onClick={() => setRitualFilter(flt.id)}
                        >
                          {flt.label}
                        </button>
                      ))}
                    </div>

                    <div className="beka-sheet-list">
                      {filteredRituals.map((ritual) => (
                        <div key={ritual.id} className="beka-sheet-row is-stacked">
                          <div className="beka-sheet-row-head">
                            <strong>{ritual.name}</strong>
                            <span className="beka-sheet-dur tabular">
                              <Clock size={12} />
                              {ritual.duration}
                            </span>
                          </div>
                          <p className="beka-sheet-detail">{ritual.detail}</p>
                          <div>
                            <a
                              href={waBookingUrl(`${ritual.name} (${ritual.duration})`)}
                              target="_blank"
                              rel="noreferrer"
                              className="beka-sheet-action"
                            >
                              <span>Agendar cita</span>
                              <ArrowUpRight size={14} />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 3: PLANES, PRIMERA VISITA & RESEÑAS */}
                {activeSheet === 'planes' && (
                  <div className="beka-sheet-pane">
                    <div className="beka-pane-intro">
                      <h3>Planes & primera visita</h3>
                      <p>{BRAND.hoursSummary}</p>
                    </div>

                    <div className="beka-plans-grid">
                      {PLANS.map((plan) => (
                        <div key={plan.id} className={`beka-plan-card ${plan.badge ? 'is-featured' : ''}`}>
                          <div className="beka-plan-head">
                            <div>
                              <strong>{plan.name}</strong>
                              <span className="beka-plan-cadence">{plan.cadence}</span>
                            </div>
                            <span className="beka-plan-price tabular">{plan.price}</span>
                          </div>
                          <p className="beka-plan-summary">{plan.summary}</p>
                          <ul className="beka-plan-list">
                            {plan.includes.map((item) => (
                              <li key={item}>
                                <span className="beka-plan-dot" aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href={waBookingUrl(`información del plan ${plan.name}`)}
                            target="_blank"
                            rel="noreferrer"
                            className="beka-sheet-action"
                          >
                            <span>Consultar {plan.name}</span>
                            <ArrowUpRight size={14} />
                          </a>
                        </div>
                      ))}
                    </div>

                    <div className="beka-faq-list">
                      {FIRST_VISIT_FAQS.map((faq) => {
                        const isOpen = openFaqId === faq.id;
                        return (
                          <div key={faq.id} className="beka-faq-item">
                            <button
                              type="button"
                              className="beka-faq-trigger"
                              aria-expanded={isOpen}
                              onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                            >
                              <span>{faq.question}</span>
                              <span className="beka-faq-icon" aria-hidden="true">
                                {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                              </span>
                            </button>
                            {isOpen && <p className="beka-faq-answer">{faq.answer}</p>}
                          </div>
                        );
                      })}
                    </div>

                    <div className="beka-voices-compact">
                      {MEMBER_VOICES.map((voice) => (
                        <blockquote key={voice.id} className="beka-voice-card">
                          <p>“{voice.quote}”</p>
                          <footer>
                            <strong>{voice.author}</strong> · {voice.context}
                          </footer>
                        </blockquote>
                      ))}
                    </div>

                    <div className="beka-sheet-cta-box">
                      <a
                        href={BRAND.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="beka-pill-wine is-full"
                      >
                        <span>Escribir directo por WhatsApp</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                )}

                {/* TAB 4: MAPA INTERACTIVO DE LA VIÑA */}
                {activeSheet === 'mapa' && (
                  <div className="beka-sheet-pane">
                    <div className="beka-pane-intro">
                      <h3>Ubicación en Urb. La Viña</h3>
                      <p>{BRAND.locationRef}.</p>
                    </div>

                    <ValenciaMap inSheet />

                    <div className="beka-sheet-cta-box">
                      <a
                        href={BRAND.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="beka-pill-wine is-full"
                      >
                        <span>Abrir ruta en Google Maps</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
