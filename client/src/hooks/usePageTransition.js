// GSAP curtain wipe route transition hook with instant scroll reset and ScrollTrigger.refresh().
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function usePageTransition(curtainRef) {
  const location = useLocation();
  const pageRef = useRef(null);
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Skip curtain on initial mount (including React StrictMode double-invoke)
    if (prevPathRef.current === location.pathname) {
      const t = setTimeout(() => ScrollTrigger.refresh(), 150);
      return () => clearTimeout(t);
    }
    prevPathRef.current = location.pathname;

    const pageEl = pageRef.current;
    const curtainEl = curtainRef?.current;
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (pageEl) {
          gsap.fromTo(
            pageEl,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.45,
              ease: 'power2.out',
              clearProps: 'opacity',
              onComplete: () => ScrollTrigger.refresh(),
            }
          );
        }
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (curtainEl) {
          const tl = gsap.timeline({
            onComplete: () => ScrollTrigger.refresh(),
          });
          tl.set(curtainEl, { yPercent: 0, y: 0, opacity: 1 })
            .to(curtainEl, {
              yPercent: -100,
              duration: 0.6,
              ease: 'power4.inOut',
            })
            .set(curtainEl, { opacity: 0 });
        }
        if (pageEl) {
          gsap.fromTo(
            pageEl,
            { opacity: 0.85, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      });
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [location.pathname, curtainRef]);

  return { pageRef, pathname: location.pathname };
}
