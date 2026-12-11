import React, { useId } from 'react';

export default function CircularEmblemLogo({ size = 'desktop' }) {
  const pathId = useId();
  const isMobile = size === 'mobile';

  return (
    <div
      className={`relative inline-flex items-center justify-center bg-transparent select-none ${
        isMobile ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-28 h-28 xl:w-32 xl:h-32'
      }`}
    >
      {/* Round Scrolling Circular Text Ring */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 w-full h-full animate-[spin_22s_linear_infinite] motion-reduce:animate-none pointer-events-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 100, 100 m -76, 0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0"
          />
        </defs>
        <text
          fill="#d4af37"
          fontSize="13.5"
          fontWeight="600"
          letterSpacing="3.4"
          className="uppercase font-sans"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            COUNTRY HOLIDAYS HOTELS &amp; RESORTS &bull;
          </textPath>
        </text>
      </svg>

      {/* Center Transparent Green Emblem */}
      <img
        src="/images/hero/green-emblem.png"
        alt="Country Holidays Hotels & Resorts Logo"
        className={`relative z-10 object-contain bg-transparent animate-[spin_36s_linear_infinite_reverse] motion-reduce:animate-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] ${
          isMobile ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-16 h-16 xl:w-[4.5rem] xl:h-[4.5rem]'
        }`}
      />
    </div>
  );
}
