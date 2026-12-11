import React, { useEffect, useRef, useState } from 'react';
import LearnMoreButton from '../../../components/common/LearnMoreButton';
import { useHeroIntro, useParallax } from '../../../hooks/useGsapAnimations';

const HERO_VIDEO = '/videos/hero-2.mp4';
const HERO_POSTER = '/images/Home.jpg';

export default function EditorialFrameHero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [heroReady, setHeroReady] = useState(() => {
    if (typeof document === 'undefined') return true;
    const loader = document.getElementById('ch-loader');
    return !loader || loader.classList.contains('up');
  });

  useEffect(() => {
    if (heroReady) return;
    const onExit = () => setHeroReady(true);
    window.addEventListener('ch:preloader-exit', onExit, { once: true });
    return () => window.removeEventListener('ch:preloader-exit', onExit);
  }, [heroReady]);

  useHeroIntro(sectionRef, heroReady);
  useParallax(videoRef, 6);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
    } else {
      video.play().catch(() => { });
    }
  }, []);
  return (
    <section
      ref={sectionRef}
      aria-label="Havanza Style Resort Hero"
      className="relative w-full bg-[#f6ecd9] pt-3 sm:pt-4 px-[10px] sm:px-4 pb-3 sm:pb-4 select-none overflow-hidden"
    >
      <div className="relative w-full h-[calc(100dvh-24px)] sm:h-[calc(100dvh-32px)] min-h-[540px] max-h-[840px] rounded-[22px] md:rounded-[32px] overflow-hidden bg-[#0e0a08] flex flex-col justify-between">
        {/* Background hero video with Home.jpg poster fallback */}
        <video
          ref={videoRef}
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Country Holidays Luxury Resort showcase video"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle dark top vignette for crisp typography */}
        <div
          className="absolute inset-x-0 top-0 h-52 sm:h-68 bg-gradient-to-b from-[#0e0a08]/55 via-[#0e0a08]/20 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Three small seagull silhouettes flying across the sky */}
        <svg
          className="absolute left-5 sm:left-16 md:left-28 top-10 sm:top-14 w-8 sm:w-12 h-5 sm:h-8 text-[#f6ecd9]/65 pointer-events-none z-10"
          viewBox="0 0 64 36"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M2 20c9-10 19-8 27 2 6-11 17-15 31-9-11 2-19 7-25 16-7-7-17-9-33-9z" />
        </svg>
        <svg
          className="absolute left-20 sm:left-36 md:left-52 top-5 sm:top-7 w-5 sm:w-6 h-3.5 sm:h-4 text-[#f6ecd9]/45 pointer-events-none z-10"
          viewBox="0 0 64 36"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M2 20c9-10 19-8 27 2 6-11 17-15 31-9-11 2-19 7-25 16-7-7-17-9-33-9z" />
        </svg>
        <svg
          className="absolute right-5 sm:right-16 md:right-28 top-8 sm:top-12 w-9 sm:w-14 h-6 sm:h-9 text-[#f6ecd9]/65 scale-x-[-1] pointer-events-none z-10"
          viewBox="0 0 64 36"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M2 20c9-10 19-8 27 2 6-11 17-15 31-9-11 2-19 7-25 16-7-7-17-9-33-9z" />
        </svg>

        {/* Centered Top Label, Main Display Title & Subtitle */}
        <div
          className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 md:pt-32 text-center"
          style={{ fontFamily: "'Chakra Petch', sans-serif" }}
        >
          <p
            data-hero-sub
            className="text-xl sm:text-2xl md:text-[1.85rem] font-normal tracking-wide text-[#14532d] mb-2 sm:mb-3 drop-shadow-[0_1px_10px_rgba(246,236,217,0.45)]"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Country Holidays Hotels &amp; Resorts
          </p>

          <h1
            data-hero-title
            className="font-bold italic uppercase tracking-[0.04em] text-4xl sm:text-6xl md:text-7xl lg:text-[6.25rem] xl:text-[7rem] leading-[0.98] text-[#f6c945] drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]"
          >
            Beyond The Ordinary.
          </h1>

          <p
            data-hero-sub
            className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#f6ecd9]/95 max-w-4xl mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
          >
            Discover extraordinary stays and unforgettable experiences.
          </p>
        </div>

        {/* Centered Learn More Button Near Bottom */}
        <div data-hero-cta data-magnetic className="relative z-10 pb-7 sm:pb-10 flex justify-center px-4">
          <LearnMoreButton to="/about" label="Learn More" variant="light" />
        </div>
      </div>

      <style>{`
        @keyframes heroSlowZoom {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.07);
          }
        }
        @keyframes heroFadeUp {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-heroSlowZoom {
          animation: heroSlowZoom 14s ease-out forwards;
        }
        .animate-heroFadeUp {
          animation: heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-heroFadeUpDelayed {
          opacity: 0;
          animation: heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-heroSlowZoom,
          .animate-heroFadeUp,
          .animate-heroFadeUpDelayed {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
