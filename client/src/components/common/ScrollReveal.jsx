// GSAP ScrollTrigger-powered reveal wrapper with reduced-motion support.
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GSAP_CONFIG } from '../../utils/gsapAnimations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = GSAP_CONFIG.REVEAL_DURATION,
}) {
  const domRef = useRef(null);

  useEffect(() => {
    const el = domRef.current;
    if (!el) return;

    // Normalize ms props (e.g. delay={100}, duration={500}) to seconds
    const normalizedDelay = delay > 10 ? delay / 1000 : delay;
    const normalizedDuration = duration > 10 ? Math.max(0.6, Math.min(1.1, duration / 1000)) : duration;

    const getFromVars = () => {
      switch (direction) {
        case 'down':
          return { y: -40, opacity: 0 };
        case 'left':
          return { x: 40, opacity: 0 };
        case 'right':
          return { x: -40, opacity: 0 };
        case 'scale':
          return { scale: 0.94, opacity: 0 };
        case 'clip':
          return { scale: 1.06, opacity: 0 };
        case 'up':
        default:
          return { y: 40, opacity: 0 };
      }
    };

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
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          el,
          getFromVars(),
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: normalizedDuration,
            delay: normalizedDelay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [direction, delay, duration]);

  return (
    <div ref={domRef} className={className}>
      {children}
    </div>
  );
}
