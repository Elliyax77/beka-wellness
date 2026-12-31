import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  MAP_VIEWBOX,
  BEKA_PIN,
  MAP_LABELS,
  ROADS_MINOR,
  ROADS_MEDIUM,
  ROADS_MAJOR,
} from '../data/valenciaMapData';
import { BRAND } from '../data/bekaData';

export default function ValenciaMap() {
  return (
    <section id="ubicacion" className="beka-map-sec" aria-labelledby="beka-map-heading">
      <div className="wrap beka-map-wrap">
        <h2 id="beka-map-heading" className="beka-map-city">
          EL VIÑEDO
        </h2>

        <a
          href={BRAND.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="beka-map-canvas"
          aria-label="Abrir ubicación de BÊKA Wellness Oasis en Google Maps"
        >
          <svg
            viewBox={MAP_VIEWBOX}
            preserveAspectRatio="xMidYMid slice"
            className="beka-map-svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="beka-map-vignette" cx="50%" cy="50%" r="65%">
                <stop offset="0%" stopColor="#261d1f" stopOpacity="0" />
                <stop offset="100%" stopColor="#120c0d" stopOpacity="0.62" />
              </radialGradient>
            </defs>

            {/* Dark matte architectural ground */}
            <rect width="1200" height="620" fill="#231c1e" />

            {/* Real OpenStreetMap road hierarchy of Norte de Valencia */}
            <path
              d={ROADS_MINOR}
              stroke="#2e2527"
              strokeWidth="1.15"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={ROADS_MEDIUM}
              stroke="#3b2f32"
              strokeWidth="2.1"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={ROADS_MAJOR}
              stroke="#171213"
              strokeWidth="5.2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={ROADS_MAJOR}
              stroke="#4a383c"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />

            {/* Real Valencia neighborhood labels */}
            {MAP_LABELS.map((lbl) => (
              <text
                key={lbl.name}
                x={lbl.x}
                y={lbl.y}
                className="beka-map-label"
                textAnchor="middle"
              >
                {lbl.name}
              </text>
            ))}

            {/* Soft edge vignette */}
            <rect width="1200" height="620" fill="url(#beka-map-vignette)" />
          </svg>

          {/* Interactive BÊKA pin */}
          <div
            className="beka-map-anchor"
            style={{
              left: `${(BEKA_PIN.x / 1200) * 100}%`,
              top: `${(BEKA_PIN.y / 620) * 100}%`,
            }}
          >
            <span className="beka-pin-ring" aria-hidden="true">
              <span className="beka-pin-pulse" />
              <span className="beka-pin-core" />
            </span>
          </div>

          {/* Architectural floating callout card (docked safely inside canvas bounds on mobile) */}
          <div className="beka-map-card">
            <strong className="beka-map-card-title">BÊKA · CALLE MANZANA 7, EL VIÑEDO</strong>
            <span className="beka-map-card-link">
              Abrir en Google Maps <ArrowUpRight size={15} />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
