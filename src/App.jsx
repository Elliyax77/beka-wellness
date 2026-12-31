import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  Instagram,
  Plus,
  Minus,
  Check,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';
import BekaWordmark from './components/BekaWordmark';
import ValenciaMap from './components/ValenciaMap';
import {
  BRAND,
  EXPERIENCES,
  RITUAL_FILTERS,
  SPA_RITUALS,
  MOOD_JOURNEYS,
  MEMBER_VOICES,
  FIRST_VISIT_FAQS,
  SCHEDULE_DAYS,
  SCHEDULE,
  HOUSE_GALLERY,
  getTodayScheduleDay,
  waBookingUrl,
  waFirstVisitPlansUrl,
  waCustomVisitUrl,
} from './data/bekaData';
import './App.css';

export default function App() {
  const todayDay = useMemo(() => getTodayScheduleDay(), []);
  const shouldReduceMotion = useReducedMotion();

  const [navSolid, setNavSolid] = useState(false);
  const [showFloatingBar, setShowFloatingBar] = useState(false);
  const [activeSection, setActiveSection] = useState('experiencias');
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeExpId, setActiveExpId] = useState(EXPERIENCES[0].id);
  const [activeMoodId, setActiveMoodId] = useState(MOOD_JOURNEYS[0].id);
  const [ritualFilter, setRitualFilter] = useState('all');
  const [activeDay, setActiveDay] = useState(todayDay);
  const [openFaqId, setOpenFaqId] = useState(FIRST_VISIT_FAQS[0].id);

  const [visitItems, setVisitItems] = useState([]);
  const [visitPulse, setVisitPulse] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeHouseSlide, setActiveHouseSlide] = useState(0);

  const heroRef = useRef(null);
  const footerRef = useRef(null);
  const expRailRef = useRef(null);
  const houseRailRef = useRef(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroPhotoY = useTransform(
    heroProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['0%', '10%']
  );

  // Preload experience stage images during idle time so switching worlds has zero flicker
  useEffect(() => {
    const preload = () => {
      EXPERIENCES.forEach((exp) => {
        const img = new Image();
        img.src = exp.image;
      });
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload);
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preload, 600);
    return () => clearTimeout(timer);
  }, []);

  // Scroll tracking for top bar solidity, active section, and Liquid Glass floating island
  useEffect(() => {
    const sectionIds = ['experiencias', 'rituales', 'horarios', 'primera-visita'];

    const onScroll = () => {
      const y = window.scrollY;
      setNavSolid(y > 36);

      const heroBottom = heroRef.current
        ? heroRef.current.offsetTop + heroRef.current.offsetHeight * 0.72
        : 420;
      const footerRect = footerRef.current?.getBoundingClientRect();
      const nearFooter = footerRect ? footerRect.top < window.innerHeight - 36 : false;

      setShowFloatingBar(y > heroBottom && !nearFooter);

      const probeY = y + window.innerHeight * 0.42;
      let currentSec = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          currentSec = id;
        }
      }
      setActiveSection(currentSec);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard handling for Architectural Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) => (idx + 1) % HOUSE_GALLERY.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) => (idx - 1 + HOUSE_GALLERY.length) % HOUSE_GALLERY.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activeExpIndex = Math.max(
    0,
    EXPERIENCES.findIndex((e) => e.id === activeExpId)
  );
  const activeExp = EXPERIENCES[activeExpIndex] || EXPERIENCES[0];
  const activeMood = MOOD_JOURNEYS.find((m) => m.id === activeMoodId) || MOOD_JOURNEYS[0];

  const filteredRituals = useMemo(() => {
    if (ritualFilter === 'all') return SPA_RITUALS;
    return SPA_RITUALS.filter((r) => r.category === ritualFilter);
  }, [ritualFilter]);

  const dayClasses = SCHEDULE[activeDay] || [];

  const toggleVisitItem = (label) => {
    setVisitItems((prev) => {
      if (prev.includes(label)) {
        return prev.filter((item) => item !== label);
      }
      setVisitPulse((n) => n + 1);
      if (prev.length >= 3) {
        return [...prev.slice(1), label];
      }
      return [...prev, label];
    });
  };

  const scrollExpRailTo = (id, index) => {
    setActiveExpId(id);
    const rail = expRailRef.current;
    if (!rail) return;
    const targetCard = rail.children[index];
    if (targetCard) {
      rail.scrollTo({
        left: targetCard.offsetLeft - 20,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleExpRailScroll = () => {
    const rail = expRailRef.current;
    if (!rail) return;
    const center = rail.scrollLeft + rail.clientWidth * 0.5;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(rail.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const diff = Math.abs(center - childCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    const matched = EXPERIENCES[closestIdx];
    if (matched && matched.id !== activeExpId) {
      setActiveExpId(matched.id);
    }
  };

  const handleHouseRailScroll = () => {
    const rail = houseRailRef.current;
    if (!rail) return;
    const center = rail.scrollLeft + rail.clientWidth * 0.5;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(rail.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const diff = Math.abs(center - childCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    if (closestIdx !== activeHouseSlide) {
      setActiveHouseSlide(closestIdx);
    }
  };

  return (
    <div className={`beka-page ${visitItems.length > 0 ? 'has-visit-tray' : ''}`}>
      {/* Minimal Cinematic Top Bar */}
      <header className={`beka-header ${navSolid || menuOpen ? 'is-solid' : ''}`}>
        <div className="wrap beka-header-inner">
          <nav className="beka-nav-side" aria-label="Secciones principales">
            <a href="#experiencias" className="beka-nav-item">
              Clases & Espacios
            </a>
            <a href="#rituales" className="beka-nav-item">
              Spa & Cabina
            </a>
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
            <a href="#horarios" className="beka-nav-item">
              Horarios
            </a>
            <a href="#primera-visita" className="beka-nav-item">
              Primera Visita
            </a>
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
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="wrap beka-drawer-links">
                <a href="#experiencias" onClick={() => setMenuOpen(false)}>
                  Clases & Espacios
                </a>
                <a href="#pausa" onClick={() => setMenuOpen(false)}>
                  Combinaciones recomendadas
                </a>
                <a href="#rituales" onClick={() => setMenuOpen(false)}>
                  Spa & Cabina
                </a>
                <a href="#horarios" onClick={() => setMenuOpen(false)}>
                  Horarios ({todayDay})
                </a>
                <a href="#comunidad" onClick={() => setMenuOpen(false)}>
                  La Casa en El Viñedo
                </a>
                <a href="#primera-visita" onClick={() => setMenuOpen(false)}>
                  Primera Visita & Planes
                </a>
                <a href="#ubicacion" onClick={() => setMenuOpen(false)}>
                  Ubicación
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
        {/* VIEWPORT 1: Full-Viewport Edge-to-Edge Cinematic Hero + Sculpted Pill CTAs */}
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
                Club de entrenamiento, spa y bienestar exclusivo para mujeres · El Viñedo, Valencia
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

                <a href="#horarios" className="beka-hero-glass-btn">
                  <span>Ver horarios</span>
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* VIEWPORT 2: Grounded Club Overview + Interactive Stage */}
        <section id="experiencias" className="beka-worlds-sec">
          <div className="wrap">
            <div className="beka-statement">
              <h2 className="beka-statement-title">
                Entrena a tu ritmo, recupérate en cabina y quédate sin prisa.
              </h2>
              <p className="beka-statement-copy">
                Un club privado solo para mujeres en El Viñedo. Reúne salas de Hot Pilates, Power
                Bike y funcional con cabinas estéticas, barra de matcha y boutique en una misma
                casa.
              </p>
            </div>

            {/* Mobile 2x2 Selector Grid (Zero Cut-Offs!) + Snap Filmstrip + Pagination Dots */}
            <div className="beka-exp-mobile" aria-label="Explorar espacios BÊKA">
              <div className="beka-exp-pills" role="tablist" aria-label="Espacios BÊKA">
                {EXPERIENCES.map((exp, idx) => {
                  const isActive = exp.id === activeExpId;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`beka-exp-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => scrollExpRailTo(exp.id, idx)}
                    >
                      {exp.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div
                ref={expRailRef}
                className="beka-exp-rail"
                onScroll={handleExpRailScroll}
              >
                {EXPERIENCES.map((exp) => (
                  <article key={exp.id} className="beka-exp-slide">
                    <div className="beka-plate-media">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: exp.objectPosition }}
                      />
                      <div className="beka-plate-shade" aria-hidden="true" />

                      <div className="beka-plate-top">
                        <span className="beka-room-tag tabular">{exp.atmosphere}</span>
                      </div>

                      <div className="beka-plate-content">
                        <div className="beka-plate-text">
                          <h3>{exp.title}</h3>
                          <p>{exp.desc}</p>
                        </div>

                        <div className="beka-plate-foot">
                          <span className="beka-plate-note">{exp.practicalNote}</span>
                          <a
                            href={waBookingUrl(exp.title)}
                            target="_blank"
                            rel="noreferrer"
                            className="beka-plate-cta"
                          >
                            <span>{exp.ctaLabel}</span>
                            <ArrowUpRight size={15} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="beka-rail-dots" aria-hidden="true">
                {EXPERIENCES.map((exp, idx) => (
                  <span
                    key={exp.id}
                    className={`beka-rail-dot ${idx === activeExpIndex ? 'is-active' : ''}`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop Monumental Split Stage: Hairline Index + Single Crossfading Frame */}
            <div className="beka-stage-desktop">
              <div className="beka-stage-index" role="tablist" aria-label="Seleccionar espacio">
                {EXPERIENCES.map((exp) => {
                  const isActive = exp.id === activeExpId;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`beka-stage-row ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveExpId(exp.id)}
                      onFocus={() => setActiveExpId(exp.id)}
                      onClick={() => setActiveExpId(exp.id)}
                    >
                      <div className="beka-stage-row-head">
                        <span className="beka-stage-row-title">{exp.title}</span>
                        <span className="beka-stage-row-room tabular">{exp.room}</span>
                      </div>
                      <p className="beka-stage-row-meta">{exp.meta}</p>
                      {isActive && <p className="beka-stage-row-desc">{exp.practicalNote}</p>}
                    </button>
                  );
                })}
              </div>

              <div className="beka-stage-frame">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={activeExp.id}
                    className="beka-stage-canvas"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.985, filter: 'blur(4px)' }
                    }
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.015, filter: 'blur(3px)' }
                    }
                    transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <img
                      src={activeExp.image}
                      alt={activeExp.title}
                      decoding="async"
                      style={{ objectPosition: activeExp.objectPosition }}
                    />
                    <div className="beka-plate-shade" aria-hidden="true" />

                    <div className="beka-plate-top">
                      <span className="beka-room-tag tabular">{activeExp.atmosphere}</span>
                    </div>

                    <div className="beka-stage-caption">
                      <div className="beka-plate-text">
                        <h3>{activeExp.title}</h3>
                        <p>{activeExp.desc}</p>
                      </div>

                      <div className="beka-plate-foot is-desktop">
                        <span className="beka-plate-note">{activeExp.practicalNote}</span>
                        <a
                          href={waBookingUrl(activeExp.title)}
                          target="_blank"
                          rel="noreferrer"
                          className="beka-plate-cta"
                        >
                          <span>{activeExp.ctaLabel}</span>
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE COMBINATION CURATOR: Balanced 2x2 Mobile Grid + Clear Single CTA */}
        <section id="pausa" className="beka-mood-sec">
          <div className="wrap beka-mood-inner">
            <div className="beka-mood-intro">
              <h2 className="beka-mood-heading">¿Qué te pide el cuerpo hoy?</h2>
              <p className="beka-mood-copy">
                Elige tu objetivo y mira cómo suelen combinar nuestras alumnas una clase con cabina
                o barra en una misma ida.
              </p>

              <div className="beka-mood-pills" role="tablist" aria-label="Elegir objetivo">
                {MOOD_JOURNEYS.map((mood) => {
                  const isActive = mood.id === activeMoodId;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`beka-mood-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveMoodId(mood.id)}
                    >
                      {mood.feeling}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="beka-mood-panel-wrap">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeMood.id}
                  className="beka-mood-panel"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'translateY(8px)', filter: 'blur(3px)' }
                  }
                  animate={{ opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'translateY(-6px)', filter: 'blur(2px)' }
                  }
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="beka-mood-panel-top">
                    <h3 className="beka-mood-rec">{activeMood.recommendation}</h3>
                    <span className="beka-mood-dur tabular">{activeMood.duration}</span>
                  </div>

                  <p className="beka-mood-summary">{activeMood.summary}</p>

                  <ul className="beka-mood-steps">
                    {activeMood.steps.map((step) => (
                      <li key={step} className="beka-mood-step tabular">
                        <span className="beka-mood-step-dot" aria-hidden="true" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="beka-mood-ctas">
                    <a
                      href={waBookingUrl(
                        `la combinación "${activeMood.recommendation}" (${activeMood.duration})`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="beka-mood-primary"
                    >
                      <span>Reservar esta combinación</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* VIEWPORT 3: Warm Travertine Sanctuary — Wrapped Filters & Spacious Labeled Rows */}
        <section id="rituales" className="beka-rituals-sec">
          <div className="wrap beka-rituals-grid">
            <div className="beka-rituals-visual">
              <img
                src="/images/beka-spa.webp"
                alt="Cabina privada de tratamientos en piedra travertino de BÊKA Wellness"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="beka-rituals-list-col">
              <h2 className="beka-rituals-heading">Cabinas privadas y aparatología estética</h2>
              <p className="beka-rituals-lead">
                Tratamientos manuales y equipos estéticos para reducir retención de líquidos,
                moldear zonas específicas o aliviar contracturas. Puedes agendar sesiones sueltas o
                paquetes.
              </p>

              <div className="beka-ritual-filters" role="tablist" aria-label="Filtrar tratamientos">
                {RITUAL_FILTERS.map((flt) => (
                  <button
                    key={flt.id}
                    type="button"
                    role="tab"
                    aria-selected={ritualFilter === flt.id}
                    className={`beka-ritual-filter-btn ${
                      ritualFilter === flt.id ? 'is-active' : ''
                    }`}
                    onClick={() => setRitualFilter(flt.id)}
                  >
                    {flt.label}
                  </button>
                ))}
              </div>

              <div className="beka-hairline-menu">
                {filteredRituals.map((ritual) => {
                  const visitLabel = `${ritual.name} (${ritual.duration})`;
                  const inVisit = visitItems.includes(visitLabel);
                  return (
                    <div key={ritual.id} className="beka-ritual-row">
                      <div className="beka-ritual-main">
                        <div className="beka-ritual-top">
                          <strong>{ritual.name}</strong>
                          <span className="beka-ritual-dur tabular">{ritual.duration}</span>
                        </div>
                        <p>{ritual.detail}</p>
                      </div>

                      <div className="beka-row-controls">
                        <button
                          type="button"
                          className={`beka-combine-btn is-light ${inVisit ? 'is-added' : ''}`}
                          onClick={() => toggleVisitItem(visitLabel)}
                        >
                          {inVisit ? <Check size={14} /> : <Plus size={14} />}
                          <span>{inVisit ? 'Combinado' : 'Combinar'}</span>
                        </button>

                        <a
                          href={waBookingUrl(visitLabel)}
                          target="_blank"
                          rel="noreferrer"
                          className="beka-ritual-book"
                        >
                          <span>Agendar</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* VIEWPORT 4: Day-Aware Class Schedule — 6-Day Fit Grid & Spacious Mobile Rows */}
        <section id="horarios" className="beka-schedule-sec">
          <div className="wrap">
            <div className="beka-schedule-head">
              <div>
                <h2 className="beka-schedule-title">Horarios de clases</h2>
                <p className="beka-schedule-sub">
                  Lunes a sábado. Reserva una clase suelta o usa <strong>Combinar</strong> para
                  unirla con una cita de cabina.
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
            </div>

            <div className="beka-schedule-rows">
              {dayClasses.map((cls) => {
                const slotLabel = `${cls.name} (${activeDay} ${cls.time})`;
                const inVisit = visitItems.includes(slotLabel);
                return (
                  <div key={`${activeDay}-${cls.time}-${cls.name}`} className="beka-sched-row">
                    <div className="beka-sched-info">
                      <div className="beka-sched-meta">
                        <span className="beka-sched-time tabular">{cls.time}</span>
                        <span className="beka-sched-sep" aria-hidden="true">
                          ·
                        </span>
                        <span className="beka-sched-room">{cls.room}</span>
                      </div>
                      <strong className="beka-sched-name">{cls.name}</strong>
                    </div>

                    <div className="beka-sched-ctas">
                      <button
                        type="button"
                        className={`beka-combine-btn ${inVisit ? 'is-added' : ''}`}
                        onClick={() => toggleVisitItem(slotLabel)}
                      >
                        {inVisit ? <Check size={14} /> : <Plus size={14} />}
                        <span>{inVisit ? 'Combinado' : 'Combinar'}</span>
                      </button>

                      <a
                        href={waBookingUrl(`${cls.name} el ${activeDay} a las ${cls.time}`)}
                        target="_blank"
                        rel="noreferrer"
                        className="beka-sched-book"
                      >
                        <span>Reservar</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="beka-schedule-foot">
              <p>
                ¿Ya eres alumna activa? Aparta tu bici o mat directo en SimplyBook. Si es tu primera
                vez, te atendemos por WhatsApp.
              </p>
              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="beka-simplybook-link"
              >
                <span>Reservar online en SimplyBook</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* VIEWPORT 5: Real Valencia House — Compact Editorial Mosaic + Lightbox */}
        <section id="comunidad" className="beka-house-sec">
          <div className="wrap">
            <div className="beka-house-head">
              <div className="beka-house-head-copy">
                <h2 className="beka-house-title">Conoce la casa en El Viñedo</h2>
                <p className="beka-house-sub">
                  Más de 12.000 mujeres han pasado por nuestras salas en Valencia: acceso privado
                  solo para chicas, coaches atentas, boutique y espacios pensados para sentirte
                  cómoda desde el primer día.
                </p>
              </div>
              <span className="beka-house-counter tabular" aria-hidden="true">
                {activeHouseSlide + 1} / {HOUSE_GALLERY.length}
              </span>
            </div>

            <div
              ref={houseRailRef}
              className="beka-house-mosaic"
              onScroll={handleHouseRailScroll}
            >
              {HOUSE_GALLERY.map((item, idx) => (
                <figure
                  key={item.id}
                  className={`beka-house-figure ${
                    item.aspect === 'landscape' ? 'is-primary' : 'is-secondary'
                  }`}
                >
                  <button
                    type="button"
                    className="beka-house-zoom"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Ampliar fotografía: ${item.caption}`}
                  >
                    <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                    <span className="beka-zoom-badge" aria-hidden="true">
                      <Maximize2 size={14} />
                    </span>
                  </button>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* VIEWPORT 6: First Visit Practical Guide + 4.7 Google Rating & Real Member Voices */}
        <section id="primera-visita" className="beka-first-sec">
          <div className="wrap beka-first-grid">
            <div className="beka-proof-col">
              <h2 className="beka-first-title">Lo que debes saber antes de tu primera visita</h2>
              <p className="beka-first-lead">
                Sin trámites complicados. Puedes venir a probar una clase suelta, agendar una cita
                de cabina o elegir tu paquete mensual.
              </p>

              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="beka-rating-bar"
                aria-label={`Calificación ${BRAND.rating} de 5 en Google Maps. Ver reseñas`}
              >
                <div className="beka-rating-score">
                  <span className="beka-rating-num tabular">{BRAND.rating}</span>
                  <div className="beka-rating-stars" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={14} fill="currentColor" strokeWidth={1.5} />
                    ))}
                  </div>
                </div>

                <div className="beka-rating-meta">
                  <strong>Calificación en Google Maps</strong>
                  <span>
                    Leer reseñas reales en Valencia <ArrowUpRight size={13} />
                  </span>
                </div>
              </a>

              <div className="beka-voices-list">
                {MEMBER_VOICES.map((voice) => (
                  <blockquote key={voice.id} className="beka-voice-item">
                    <p>“{voice.quote}”</p>
                    <footer>
                      <strong>{voice.author}</strong>
                      <span> · {voice.context}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="beka-faq-col">
              <div className="beka-hours-strip tabular">
                <span>Horario de la casa</span>
                <strong>{BRAND.hoursSummary}</strong>
              </div>

              <div className="beka-faq-list">
                {FIRST_VISIT_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className={`beka-faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="beka-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      >
                        <span>{faq.question}</span>
                        <span className="beka-faq-icon" aria-hidden="true">
                          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </span>
                      </button>

                      {isOpen && <p className="beka-faq-answer">{faq.answer}</p>}
                    </div>
                  );
                })}
              </div>

              <div className="beka-faq-cta-wrap">
                <a
                  href={waFirstVisitPlansUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="beka-first-cta"
                >
                  <span>Consultar precios y planes por WhatsApp</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* VIEWPORT 7: Custom Dark Valencia Map (El Viñedo / La Viña) -> Google Maps */}
        <ValenciaMap />
      </main>

      {/* Architectural Closing Footer */}
      <footer ref={footerRef} className="beka-footer">
        <div className="wrap beka-footer-top">
          <BekaWordmark className="is-large" showSub />

          <div className="beka-footer-actions">
            <a
              href={
                visitItems.length > 0 ? waCustomVisitUrl(visitItems) : waFirstVisitPlansUrl()
              }
              target="_blank"
              rel="noreferrer"
              className="beka-footer-btn"
            >
              <span>
                {visitItems.length > 0
                  ? `Agendar mi visita (${visitItems.length})`
                  : 'Escribir por WhatsApp'}
              </span>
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

      {/* Floating Liquid Glass Island (Shortcuts + Combined Visit Morph) */}
      <AnimatePresence>
        {(showFloatingBar || visitItems.length > 0) && (
          <motion.aside
            className={`beka-glass-island ${visitItems.length > 0 ? 'has-visit' : ''}`}
            aria-label="Atajos y reserva rápida"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, transform: 'translateY(22px)' }
            }
            animate={{ opacity: 1, scale: 1, transform: 'translateY(0px)' }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, transform: 'translateY(18px)' }
            }
            transition={{ type: 'spring', bounce: 0, duration: 0.36 }}
          >
            {visitItems.length > 0 ? (
              <div className="beka-concierge-visit">
                <div className="beka-concierge-summary">
                  <motion.span
                    key={visitPulse}
                    className="beka-concierge-count tabular"
                    initial={shouldReduceMotion ? false : { scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                  >
                    Visita combinada ({visitItems.length})
                  </motion.span>
                  <span className="beka-concierge-items">{visitItems.join(' + ')}</span>
                </div>

                <div className="beka-concierge-btns">
                  <button
                    type="button"
                    className="beka-concierge-clear"
                    onClick={() => setVisitItems([])}
                    aria-label="Vaciar visita combinada"
                  >
                    <X size={15} />
                  </button>
                  <a
                    href={waCustomVisitUrl(visitItems)}
                    target="_blank"
                    rel="noreferrer"
                    className="beka-island-cta"
                  >
                    <span>Agendar</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ) : (
              <nav className="beka-island-nav" aria-label="Navegación flotante">
                <a
                  href="#experiencias"
                  className={`beka-island-link ${
                    activeSection === 'experiencias' ? 'is-current' : ''
                  }`}
                >
                  Clases
                </a>
                <a
                  href="#rituales"
                  className={`beka-island-link ${activeSection === 'rituales' ? 'is-current' : ''}`}
                >
                  Spa
                </a>
                <a
                  href="#horarios"
                  className={`beka-island-link ${activeSection === 'horarios' ? 'is-current' : ''}`}
                >
                  Hoy
                </a>
                <a
                  href="#primera-visita"
                  className={`beka-island-link ${
                    activeSection === 'primera-visita' ? 'is-current' : ''
                  }`}
                >
                  Planes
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
            )}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Architectural Full-Screen Lightbox for Real Valencia Photography */}
      <AnimatePresence>
        {lightboxIndex !== null && HOUSE_GALLERY[lightboxIndex] && (
          <motion.div
            className="beka-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Galería de BÊKA House en Valencia"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
          >
            <div className="beka-lightbox-top" onClick={(e) => e.stopPropagation()}>
              <span className="tabular">
                {lightboxIndex + 1} / {HOUSE_GALLERY.length}
              </span>
              <button
                type="button"
                className="beka-lightbox-close"
                onClick={() => setLightboxIndex(null)}
                aria-label="Cerrar vista ampliada"
              >
                <X size={20} />
              </button>
            </div>

            <div className="beka-lightbox-stage" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="beka-lightbox-nav is-prev"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + HOUSE_GALLERY.length) % HOUSE_GALLERY.length
                  )
                }
                aria-label="Fotografía anterior"
              >
                <ChevronLeft size={22} />
              </button>

              <motion.figure
                key={HOUSE_GALLERY[lightboxIndex].id}
                className="beka-lightbox-figure"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              >
                <img
                  src={HOUSE_GALLERY[lightboxIndex].src}
                  alt={HOUSE_GALLERY[lightboxIndex].alt}
                />
                <figcaption>{HOUSE_GALLERY[lightboxIndex].caption}</figcaption>
              </motion.figure>

              <button
                type="button"
                className="beka-lightbox-nav is-next"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % HOUSE_GALLERY.length)}
                aria-label="Siguiente fotografía"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
