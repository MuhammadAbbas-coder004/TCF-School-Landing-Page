import React from 'react';

export const RoyalCentralLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <a
    href="#top"
    className={`inline-flex items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4D343] ${className}`}
    aria-label="Royal Central School Home"
  >
    {/* Geometric 4-point crest emblem */}
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M18 3L21 13.5L31.5 16.5L21 19.5L18 30L15 19.5L4.5 16.5L15 13.5L18 3Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="16.5" r="2.2" fill="currentColor" />
      <path
        d="M11 9.5L13 11.5M25 9.5L23 11.5M11 23.5L13 21.5M25 23.5L23 21.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
    <span className="font-display text-[11px] leading-[1.05] tracking-[0.06em] uppercase">
      ROYAL
      <br />
      CENTRAL
      <br />
      SCHOOL
    </span>
  </a>
);

export const LightningBoltDoodle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 76 76"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Offset white shadow */}
    <path
      d="M14 19L45 14L38 35L62 34L36 62L42 42L14 19Z"
      fill="#FFFFFF"
      transform="translate(-4, 4)"
    />
    {/* Lime green bolt with bold dark outline */}
    <path
      d="M14 19L45 14L38 35L62 34L36 62L42 42L14 19Z"
      fill="#B4E33D"
      stroke="#1A1A1A"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const PurpleSquiggle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 110"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M14 96C26 70 48 44 58 48C68 52 46 82 36 74C26 66 64 26 88 26C106 26 90 66 76 62C62 58 98 14 126 16C146 18 130 56 116 50C102 44 134 14 166 10"
      stroke="#9B6AC8"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const OrangeSquiggle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 175 90"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M12 64C22 44 38 22 48 28C58 34 40 62 32 54C24 46 58 18 82 22C100 25 84 62 70 56C56 50 94 20 124 24C144 27 128 60 114 54C100 48 132 28 164 34"
      stroke="#D68D3E"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const YellowFlowerDoodle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <g fill="#F4D343">
      <ellipse cx="40" cy="18" rx="10" ry="14" />
      <ellipse cx="40" cy="62" rx="10" ry="14" />
      <ellipse cx="18" cy="40" rx="14" ry="10" />
      <ellipse cx="62" cy="40" rx="14" ry="10" />
      <ellipse cx="24" cy="24" rx="10" ry="13" transform="rotate(-45 24 24)" />
      <ellipse cx="56" cy="56" rx="10" ry="13" transform="rotate(-45 56 56)" />
      <ellipse cx="56" cy="24" rx="10" ry="13" transform="rotate(45 56 24)" />
      <ellipse cx="24" cy="56" rx="10" ry="13" transform="rotate(45 24 56)" />
    </g>
    <circle cx="40" cy="40" r="8.5" fill="#5E3E1E" />
  </svg>
);

/**
 * Global SVG clip-path definitions for the exact 4-lobed quatrefoil cards
 * and rounded clover-top arch cards from the design.
 */
export const CardShapeClipDefs: React.FC = () => (
  <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
    <defs>
      {/* 4-lobed rounded quatrefoil / clover shape (Section 2) */}
      <clipPath id="quatrefoil-clip" clipPathUnits="objectBoundingBox">
        <path d="M 0.5,0.03 C 0.67,0.03 0.77,0.12 0.77,0.25 C 0.89,0.25 0.97,0.34 0.97,0.5 C 0.97,0.66 0.89,0.75 0.77,0.75 C 0.77,0.88 0.67,0.97 0.5,0.97 C 0.33,0.97 0.23,0.88 0.23,0.75 C 0.11,0.75 0.03,0.66 0.03,0.5 C 0.03,0.34 0.11,0.25 0.23,0.25 C 0.23,0.12 0.33,0.03 0.5,0.03 Z" />
      </clipPath>

      {/* Rounded clover-top arch shape (Section 5) */}
      <clipPath id="arch-clover-clip" clipPathUnits="objectBoundingBox">
        <path d="M 0.5,0.02 C 0.68,0.02 0.78,0.12 0.78,0.25 C 0.91,0.25 0.98,0.34 0.98,0.50 L 0.98,0.84 C 0.98,0.94 0.90,0.98 0.78,0.98 L 0.22,0.98 C 0.10,0.98 0.02,0.94 0.02,0.84 L 0.02,0.50 C 0.02,0.34 0.09,0.25 0.22,0.25 C 0.22,0.12 0.32,0.02 0.5,0.02 Z" />
      </clipPath>
    </defs>
  </svg>
);
