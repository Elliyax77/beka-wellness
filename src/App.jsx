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
  Star,
} from 'lucide-react';
import BekaWordmark from './components/BekaWordmark';
import ValenciaMap from './components/ValenciaMap';
import {
  BRAND,
  EXPERIENCES,
  RITUAL_FILTERS,
  SPA_RITUALS,
  MEMBER_VOICES,
  FIRST_VISIT_FAQS,
  SCHEDULE_DAYS,
  SCHEDULE,
  HOUSE_GALLERY,
  getTodayScheduleDay,
  waBookingUrl,
  waFirstVisitPlansUrl,
} from './data/bekaData';
import './App.css';

const MOVEMENT_FRAMES = EXPERIENCES.filter((e) => e.id !== 'calm');
const CALM_FRAME = EXPERIENCES.find((e) => e.id === 'calm') || EXPERIENCES[3];

const SHEET_TABS = [
  { id: 'horarios', label: 'Horarios' },
  { id: 'spa', label: 'Spa & Cabina' },
  { id: 'planes', label: 'Primera Visita' },
];

export default function App() {
  const todayDay = useMemo(() => getTodayScheduleDay(), []);
  const shouldReduceMotion = useReducedMotion();

  const [navSolid, setNavSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Full-bleed background switchers (1 image at a time per chapter, zero clutter)
  const [activeMoveId, setActiveMoveId] = useState(MOVEMENT_FRAMES[0].id);
  const [activeHouseId, setActiveHouseId] = useState(HOUSE_GALLERY[0].id);

  // On-demand Utility Sheet ('horarios' | 'spa' | 'planes' | null)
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

  // Preload full-bleed background images during idle time so switching frames is instant
  useEffect(() => {
    const preload = () => {
      [...MOVEMENT_FRAMES.map((m) => m.image), CALM_FRAME.image, ...HOUSE_GALLERY.map((h) => h.src)].forEach(
        (src) => {
          const img = new Image();
          img.src = src;
        }
      );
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

  const activeMove = MOVEMENT_FRAMES.find((m) => m.id === activeMoveId) || MOVEMENT_FRAMES[0];
  const activeHouse = HOUSE_GALLERY.find((h) => h.id === activeHouseId) || HOUSE_GALLERY[0];

  const filteredRituals = useMemo(() => {
    if (ritualFilter === 'all') return SPA_RITUALS;
    return SPA_RITUALS.filter((r) => r.category === ritualFilter);
  }, [ritualFilter]);

  const dayClasses = SCHEDULE[activeDay] || [];

  const houseTabs = [
    { id: 'interior', label: 'Sala Principal' },
    { id: 'facade', label: 'Fachada' },
    { id: 'community', label: 'Comunidad' },
  ];

  return (
    <div className="beka-page">
      {/* Minimal Cinematic Top Bar */}
      <header className={`beka-header ${navSolid || menuOpen ? 'is-solid' : ''}`}>
        <div className="wrap beka-header-inner">
          <nav className="beka-nav-side" aria-label="Espacios y utilidades">
            <a href="#espacios" className="beka-nav-item">
              Espacios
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

          <nav className="beka-nav-side is-right" aria-label="Horarios y primera visita">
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
                <a href="#espacios" onClick={() => setMenuOpen(false)}>
                  <span>Clases & Club</span>
                </a>
                <a href="#casa" onClick={() => setMenuOpen(false)}>
                  <span>La Casa en El Viñedo</span>
                </a>
                <a href="#ubicacion" onClick={() => setMenuOpen(false)}>
                  <span>Mapa & Ubicación</span>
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
        {/* FRAME 1: HERO (Preserved & loved by user) */}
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
                Entrenamiento, spa y bienestar exclusivo para mujeres · El Viñedo, Valencia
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

        {/* FRAME 2: FULL-BLEED MOVEMENT & SOCIAL CLUB STAGE (Image as background + minimal copy inside) */}
        <section id="espacios" className="beka-billboard">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={activeMove.id}
              src={activeMove.image}
              alt={activeMove.title}
              className="beka-billboard-bg"
              style={{ objectPosition: activeMove.objectPosition }}
              decoding="async"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.03, filter: 'blur(5px)' }
              }
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.99, filter: 'blur(3px)' }
              }
              transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
            />
          </AnimatePresence>

          <div className="beka-billboard-veil" aria-hidden="true" />

          <div className="wrap beka-billboard-inner">
            <div className="beka-billboard-top">
              <div className="beka-glass-switcher" role="tablist" aria-label="Elegir sala">
                {MOVEMENT_FRAMES.map((frame) => {
                  const isActive = frame.id === activeMove.id;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`beka-switch-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveMoveId(frame.id)}
                    >
                      {frame.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="beka-billboard-body">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeMove.id}
                  className="beka-billboard-copy"
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(10px)' }
                  }
                  animate={{ opacity: 1, transform: 'translateY(0px)' }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-6px)' }
                  }
                  transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                >
                  <h2 className="beka-billboard-title">{activeMove.title}</h2>
                  <p className="beka-billboard-desc">{activeMove.desc}</p>

                  <div className="beka-billboard-actions">
                    <a
                      href={waBookingUrl(activeMove.title)}
                      target="_blank"
                      rel="noreferrer"
                      className="beka-pill-wine"
                    >
                      <span>{activeMove.ctaLabel}</span>
                      <ArrowUpRight size={15} />
                    </a>

                    <button
                      type="button"
                      className="beka-pill-glass"
                      onClick={() => openUtility('horarios')}
                    >
                      <span>Horarios de hoy ({todayDay})</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* FRAME 3: FULL-BLEED SPA & CABINAS STAGE (Treatments menu tucked cleanly into sheet) */}
        <section id="spa" className="beka-billboard is-calm">
          <img
            src={CALM_FRAME.image}
            alt={CALM_FRAME.title}
            className="beka-billboard-bg"
            style={{ objectPosition: CALM_FRAME.objectPosition }}
            loading="lazy"
            decoding="async"
          />
          <div className="beka-billboard-veil is-deep" aria-hidden="true" />

          <div className="wrap beka-billboard-inner is-bottom">
            <div className="beka-billboard-body">
              <div className="beka-billboard-copy">
                <h2 className="beka-billboard-title">Cabinas privadas y aparatología estética.</h2>
                <p className="beka-billboard-desc">
                  Masajes descontracturantes, drenaje linfático manual y moldeado corporal — con o
                  sin membresía de clases.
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

        {/* FRAME 4: FULL-BLEED REAL VALENCIA HOUSE STAGE (1 background frame + 4.7 badge + First Visit trigger) */}
        <section id="casa" className="beka-billboard">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={activeHouse.id}
              src={activeHouse.src}
              alt={activeHouse.alt}
              className="beka-billboard-bg"
              style={{
                objectPosition: activeHouse.aspect === 'portrait' ? 'center 24%' : 'center center',
              }}
              loading="lazy"
              decoding="async"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.03, filter: 'blur(5px)' }
              }
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.99, filter: 'blur(3px)' }
              }
              transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
            />
          </AnimatePresence>

          <div className="beka-billboard-veil is-deep" aria-hidden="true" />

          <div className="wrap beka-billboard-inner">
            <div className="beka-billboard-top">
              <div className="beka-glass-switcher" role="tablist" aria-label="Vistas de la casa">
                {houseTabs.map((tab) => {
                  const isActive = tab.id === activeHouse.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`beka-switch-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveHouseId(tab.id)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="beka-billboard-body">
              <div className="beka-billboard-copy">
                <h2 className="beka-billboard-title">Nuestra casa en El Viñedo.</h2>
                <p className="beka-billboard-desc">
                  Calle Manzana 7 · Más de 12.000 mujeres, estacionamiento frente a la puerta,
                  boutique y acceso exclusivo para chicas.
                </p>

                <div className="beka-billboard-actions">
                  <button
                    type="button"
                    className="beka-pill-wine"
                    onClick={() => openUtility('planes')}
                  >
                    <span>Tu primera visita & planes</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="beka-pill-glass tabular"
                    aria-label={`Calificación ${BRAND.rating} en Google Maps`}
                  >
                    <Star size={14} fill="currentColor" strokeWidth={1.5} />
                    <span>{BRAND.rating} en Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FRAME 5: GEOREFERENCED DARK VALENCIA MAP */}
        <ValenciaMap />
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
          <span>{BRAND.location} · Exclusivo para mujeres</span>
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
            onClick={() =>
              setActiveSheet((curr) => (curr === 'horarios' ? null : 'horarios'))
            }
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

          <a href="#ubicacion" className="beka-island-link">
            Mapa
          </a>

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

      {/* ON-DEMAND SWIPEABLE LIQUID GLASS BOTTOM SHEET (Horarios | Spa | Primera Visita) */}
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

                    <div className="beka-sheet-list">
                      {dayClasses.map((cls) => (
                        <div
                          key={`${activeDay}-${cls.time}-${cls.name}`}
                          className="beka-sheet-row"
                        >
                          <div className="beka-sheet-row-info">
                            <span className="beka-sheet-time tabular">
                              {cls.time} · {cls.room}
                            </span>
                            <strong>{cls.name}</strong>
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

                {/* TAB 3: PRIMERA VISITA, PLANES & RESEÑAS */}
                {activeSheet === 'planes' && (
                  <div className="beka-sheet-pane">
                    <div className="beka-pane-intro">
                      <h3>Tu primera visita a BÊKA</h3>
                      <p>{BRAND.hoursSummary}</p>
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
                        href={waFirstVisitPlansUrl()}
                        target="_blank"
                        rel="noreferrer"
                        className="beka-pill-wine is-full"
                      >
                        <span>Consultar precios y planes por WhatsApp</span>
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
