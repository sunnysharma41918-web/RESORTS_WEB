import React from 'react';
import ScrollReveal from './ScrollReveal';

const SPIN_TYPES = new Set(['sunflower', 'daisy', 'marigold']);

function renderFlowerSvg(type, motionClass) {
  switch (type) {
    case 'daisy':
      return (
        <svg className={`w-full h-full ${motionClass}`} viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="19"
              rx="8"
              ry="18"
              fill="#f6ecd9"
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="16" fill="#f6c945" />
          <circle cx="50" cy="50" r="8" fill="#f08a4b" />
        </svg>
      );

    case 'marigold':
      return (
        <svg className={`w-full h-full ${motionClass}`} viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, i) => (
            <ellipse
              key={`outer-${i}`}
              cx="50"
              cy="17"
              rx="8"
              ry="16"
              fill="#d97736"
              transform={`rotate(${i * 22.5} 50 50)`}
            />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={`mid-${i}`}
              cx="50"
              cy="25"
              rx="7"
              ry="13"
              fill="#f08a4b"
              transform={`rotate(${i * 30 + 15} 50 50)`}
            />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <ellipse
              key={`inner-${i}`}
              cx="50"
              cy="33"
              rx="5.5"
              ry="10"
              fill="#f6c945"
              transform={`rotate(${i * 36} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="10" fill="#f6b92b" />
          <circle cx="50" cy="50" r="5" fill="#3b2a26" />
        </svg>
      );

    case 'lotus':
      return (
        <svg className={`w-full h-full ${motionClass}`} viewBox="0 0 100 100" aria-hidden="true">
          {/* Outer wide petals */}
          <path d="M50 76 C22 72 10 52 16 32 C30 40 42 54 50 76 Z" fill="#d97736" />
          <path d="M50 76 C78 72 90 52 84 32 C70 40 58 54 50 76 Z" fill="#d97736" />
          {/* Mid petals */}
          <path d="M50 76 C28 64 22 38 30 20 C42 32 48 52 50 76 Z" fill="#f08a4b" />
          <path d="M50 76 C72 64 78 38 70 20 C58 32 52 52 50 76 Z" fill="#f08a4b" />
          {/* Center cream petal */}
          <path d="M50 76 C36 56 38 28 50 12 C62 28 64 56 50 76 Z" fill="#f6ecd9" />
          {/* Base & heart */}
          <ellipse cx="50" cy="77" rx="18" ry="6" fill="#b9e36a" />
          <circle cx="50" cy="64" r="6" fill="#f6c945" />
        </svg>
      );

    case 'poppy':
      return (
        <svg className={`w-full h-full ${motionClass}`} viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <circle
              key={i}
              cx="50"
              cy="28"
              r="21"
              fill={i % 2 === 0 ? '#d97736' : '#f08a4b'}
              transform={`rotate(${i * 72} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="14" fill="#3b2a26" />
          {Array.from({ length: 8 }).map((_, i) => (
            <circle
              key={`dot-${i}`}
              cx="50"
              cy="39"
              r="2.2"
              fill="#f6c945"
              transform={`rotate(${i * 45} 50 50)`}
            />
          ))}
        </svg>
      );

    case 'leaf':
      return (
        <svg className={`w-full h-full ${motionClass}`} viewBox="0 0 100 100" aria-hidden="true">
          {/* Flat stem */}
          <path d="M20 84 C34 70 46 54 54 34 L58 37 C50 58 38 74 24 88 Z" fill="#d97736" />
          {/* Left leaf */}
          <path d="M40 66 C18 64 12 44 26 32 C42 36 46 52 40 66 Z" fill="#b9e36a" />
          {/* Top leaf */}
          <path d="M52 44 C46 22 60 8 78 14 C82 32 68 46 52 44 Z" fill="#b9e36a" />
          {/* Right leaf */}
          <path d="M48 64 C66 56 84 62 86 78 C70 86 52 78 48 64 Z" fill="#8fd3ec" />
        </svg>
      );

    case 'sunflower':
    default:
      return (
        <svg className={`w-full h-full ${motionClass}`} viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="20"
              rx="7"
              ry="17"
              fill="#f6b92b"
              transform={`rotate(${i * (360 / 14)} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="15" fill="#5a3a22" />
          <circle cx="50" cy="50" r="9" fill="#3b2a26" />
        </svg>
      );
  }
}

export function Flora({ type = 'sunflower', className = '' }) {
  const isSpin = SPIN_TYPES.has(type);
  const motionClass = isSpin
    ? 'flora-spin animate-[spin_40s_linear_infinite] motion-reduce:animate-none'
    : 'flora-sway motion-reduce:animate-none';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none z-0 ${className}`}
    >
      <style>{`
        @keyframes floraSway {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        .flora-sway {
          animation: floraSway 7s ease-in-out infinite;
          transform-origin: center;
        }
        @media (prefers-reduced-motion: reduce) {
          .flora-spin, .flora-sway {
            animation: none !important;
          }
        }
      `}</style>
      <ScrollReveal direction="scale" duration={650} className="w-full h-full">
        {renderFlowerSvg(type, motionClass)}
      </ScrollReveal>
    </div>
  );
}

export default Flora;
