// Fixed header with GSAP hide-on-scroll-down / show-on-scroll-up, 80px blur trigger, and staggered nav intro.
import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DesktopNavbar from './DesktopNavbar';
import MobileNavbar from './MobileNavbar';
import MobileMenu from './MobileMenu';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const isHeroPage =
    location.pathname === '/' ||
    location.pathname === '/about' ||
    location.pathname === '/offers' ||
    location.pathname === '/celebrations' ||
    location.pathname.startsWith('/banquet') ||
    location.pathname === '/gallery' ||
    location.pathname === '/contact';

  // Track 80px scroll threshold for background/blur
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Hide header on scroll down, show on scroll up + initial nav item stagger
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const mm = gsap.matchMedia();
    let hidden = false;
    let lastY = window.scrollY;

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Initial nav items entrance (synced with preloader exit if present)
        const navItems = header.querySelectorAll('[data-nav-item]');
        const runNavIntro = () => {
          if (!navItems.length) return;
          gsap.fromTo(
            navItems,
            { y: -14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.05,
              delay: 0.25,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        };

        const loaderEl = document.getElementById('ch-loader');
        if (loaderEl && !loaderEl.classList.contains('up')) {
          if (navItems.length) gsap.set(navItems, { y: -14, opacity: 0 });
          const onExit = () => runNavIntro();
          window.addEventListener('ch:preloader-exit', onExit, { once: true });
        } else {
          runNavIntro();
        }

        // Scroll direction show/hide
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: () => {
            const currentY = window.scrollY;
            if (currentY <= 80) {
              if (hidden) {
                hidden = false;
                gsap.to(header, { yPercent: 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
              }
              lastY = currentY;
              return;
            }
            const delta = currentY - lastY;
            if (delta > 6 && !hidden) {
              hidden = true;
              gsap.to(header, { yPercent: -105, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
            } else if (delta < -6 && hidden) {
              hidden = false;
              gsap.to(header, { yPercent: 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
            }
            lastY = currentY;
          },
        });
      });
    }, header);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const floatOverHero = isHeroPage && !scrolled;

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 select-none transition-colors duration-300 ${
          floatOverHero
            ? 'bg-transparent'
            : 'bg-[#f6ecd9]/95 backdrop-blur-xl shadow-[0_6px_24px_rgba(59,42,38,0.08)]'
        }`}
      >
        <DesktopNavbar floatOverHero={floatOverHero} />
        <MobileNavbar floatOverHero={floatOverHero} />
      </header>

      <MobileMenu />
    </>
  );
}
