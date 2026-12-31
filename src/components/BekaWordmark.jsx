import React from 'react';

/**
 * Custom architectural vector wordmark matching BÊKA's real '3ĒKA' facade & neon signage:
 * - Uniform tubular monoline stroke with aligned rounded pill caps on the open-spine 'B' ('3')
 * - Soft-cornered geometric 'Ē' with centered floating macron bar
 * - Smooth modular 'K'
 * - Tapered rounded-arch 'A'
 */
export default function BekaWordmark({ className = '', showSub = false }) {
  return (
    <span className={`beka-brand ${className}`}>
      <svg
        className="beka-wordmark-svg"
        viewBox="0 0 188 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="BÊKA"
      >
        {/* Open-spine 'B' ('3') — all 3 left pill terminals aligned at x=6 */}
        <path
          d="M6 10.5H23.2C27.5 10.5 30.8 13.5 30.8 17.25C30.8 21 27.5 24 23.2 24H6M23.2 24H24C28.4 24 31.8 27 31.8 30.75C31.8 34.5 28.4 37.5 24 37.5H6"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 'Ē' — smooth rounded left spine + centered macron */}
        <path
          d="M57.5 4.2H73.5"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M76 10.5H60.5C54.7 10.5 51 14.2 51 20V28C51 33.8 54.7 37.5 60.5 37.5H76"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52.5 24H72.5"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
        />

        {/* 'K' — modular curved junction matching real neon sign */}
        <path
          d="M96 10.5V37.5"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d="M118.5 10.5L106.5 21.8C104.7 23.5 102.4 24.3 99.8 24.3H96.5"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M103.5 24.2C106.2 24.4 108.5 25.8 110.2 28.1L119.5 37.5"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Tapered rounded-arch 'A' */}
        <path
          d="M139.5 37.5L143.2 20.8C144.6 14.5 149.3 10.5 155.5 10.5C161.7 10.5 166.4 14.5 167.8 20.8L171.5 37.5"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M143.2 27.2H167.8"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
      </svg>
      {showSub && <span className="beka-brand-sub">Wellness Oasis</span>}
    </span>
  );
}
