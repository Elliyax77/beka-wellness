import React from 'react';

/**
 * Custom architectural vector wordmark matching BÊKA's real '3ĒKA' facade & neon signage:
 * - Open-left rounded '3'
 * - Geometric 'Ē' with floating macron bar
 * - Clean 'K'
 * - Signature rounded-arch 'A'
 */
export default function BekaWordmark({ className = '', showSub = false }) {
  return (
    <span className={`beka-brand ${className}`}>
      <svg
        className="beka-wordmark-svg"
        viewBox="0 0 196 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="BÊKA"
      >
        {/* Open-left '3' */}
        <path
          d="M6 10.5H24.5C29.5 10.5 32.8 13.1 32.8 16.8C32.8 19.8 30.8 21.9 27.5 22.7C31.3 23.4 33.8 26 33.8 29.6C33.8 34.1 30 37 24.2 37H6"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 23H25.5"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* 'Ē' with macron */}
        <path
          d="M55 4.2H75"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M77 10.8H55.5C53.6 10.8 52.2 12.2 52.2 14.1V33.7C52.2 35.6 53.6 37 55.5 37H77"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M53.5 23.6H73.5"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* 'K' */}
        <path
          d="M99 10.5V37M122 10.5L101.5 24.2L123 37"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Rounded-arch 'A' matching the exact sign on BÊKA's building */}
        <path
          d="M144 37V22.5C144 15.2 149.4 10.3 156.8 10.3C164.2 10.3 169.6 15.2 169.6 22.5V37"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M145.5 26.2H168"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      {showSub && <span className="beka-brand-sub">Wellness Oasis</span>}
    </span>
  );
}
