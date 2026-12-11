// Reusable React hooks wrapping GSAP + ScrollTrigger with StrictMode-safe cleanup.
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScrollAnimations, setupHeroIntro } from '../utils/gsapAnimations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * One-line hook for any page or section container:
 * automatically wires data-reveal, data-reveal-grid, data-image-reveal,
 * data-parallax, data-underline, data-count, data-card-lift, and data-magnetic.
 */
export function useGsapPage(ref, deps = []) {
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;
    const cleanup = initScrollAnimations(el);
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => {
      clearTimeout(refreshTimer);
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Hero intro hook: splits [data-hero-title] into word masks, then sequences
 * [data-hero-sub] and [data-hero-cta]. Waits if `ready` is false (e.g. preloader active).
 */
export function useHeroIntro(ref, ready = true) {
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;
    return setupHeroIntro(el, { ready });
  }, [ref, ready]);
}

/**
 * Single-element scroll reveal hook.
 */
export function useScrollReveal(ref, { y = 40, duration = 0.9, delay = 0 } = {}) {
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        );
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          el,
          { y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration,
            delay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }
        );
      });
    }, el);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [ref, y, duration, delay]);
}

/**
 * Subtle scrubbed parallax hook for images/backgrounds.
 */
export function useParallax(ref, shift = 8) {
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const trigger = el.closest('section') || el.parentElement || el;
        gsap.fromTo(
          el,
          { yPercent: -shift },
          {
            yPercent: shift,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, el);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [ref, shift]);
}
