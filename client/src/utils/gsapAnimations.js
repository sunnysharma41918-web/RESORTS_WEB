// Reusable GSAP + ScrollTrigger animation utilities, splitLines, and reduced-motion presets.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Tweak these 3 values to adjust site-wide animation pacing and depth:
export const GSAP_CONFIG = {
  REVEAL_DURATION: 0.9, // Scroll reveal & underline duration (seconds)
  HERO_STAGGER: 0.08, // Delay between hero headline words (seconds)
  PARALLAX_SHIFT: 8, // Parallax vertical travel range (-8% to +8%)
};

/**
 * Splits text/inline-span elements into overflow-hidden word masks
 * without paid SplitText. Returns { words, restore }.
 */
export function splitLines(element) {
  if (!element) return { words: [], restore: () => {} };

  const originalHTML = element.innerHTML;
  const words = [];

  const wrapTextNode = (textNode) => {
    const text = textNode.nodeValue;
    if (!text) return null;
    const frag = document.createDocumentFragment();
    const parts = text.split(/(\s+)/);
    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
      } else {
        const mask = document.createElement('span');
        mask.style.display = 'inline-block';
        mask.style.overflow = 'hidden';
        mask.style.verticalAlign = 'top';
        mask.style.paddingBottom = '0.06em';
        mask.style.marginBottom = '-0.06em';

        const inner = document.createElement('span');
        inner.className = 'gsap-split-word';
        inner.style.display = 'inline-block';
        inner.textContent = part;

        mask.appendChild(inner);
        frag.appendChild(mask);
        words.push(inner);
      }
    });
    return frag;
  };

  const processNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = wrapTextNode(node);
      if (frag && node.parentNode) {
        node.parentNode.replaceChild(frag, node);
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(processNode);
    }
  };

  Array.from(element.childNodes).forEach(processNode);

  return {
    words,
    restore: () => {
      if (element) element.innerHTML = originalHTML;
    },
  };
}

/**
 * Animates a hero section's headline (word masks), subtext, and CTAs.
 * Respects prefers-reduced-motion via gsap.matchMedia().
 */
export function setupHeroIntro(root, { ready = true } = {}) {
  if (!root) return () => {};

  const restores = [];
  const mm = gsap.matchMedia();

  const ctx = gsap.context(() => {
    const titleEl = root.querySelector('[data-hero-title]');
    const subEls = root.querySelectorAll('[data-hero-sub]');
    const ctaEls = root.querySelectorAll('[data-hero-cta]');

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const targets = [titleEl, ...subEls, ...ctaEls].filter(Boolean);
      if (!ready) {
        gsap.set(targets, { opacity: 0 });
        return;
      }
      gsap.fromTo(
        targets,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out', clearProps: 'opacity' }
      );
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let splitWords = [];
      if (titleEl) {
        const res = splitLines(titleEl);
        splitWords = res.words;
        restores.push(res.restore);
      }

      if (!ready) {
        if (splitWords.length) gsap.set(splitWords, { yPercent: 110 });
        if (subEls.length) gsap.set(subEls, { y: 28, opacity: 0 });
        if (ctaEls.length) gsap.set(ctaEls, { y: 22, opacity: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      if (splitWords.length) {
        tl.fromTo(
          splitWords,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.95,
            stagger: GSAP_CONFIG.HERO_STAGGER,
            ease: 'power4.out',
            clearProps: 'transform',
          }
        );
      }

      if (subEls.length) {
        tl.fromTo(
          subEls,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          splitWords.length ? '-=0.5' : 0
        );
      }

      if (ctaEls.length) {
        tl.fromTo(
          ctaEls,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }
    });
  }, root);

  return () => {
    ctx.revert();
    mm.revert();
    restores.forEach((fn) => fn());
  };
}

/**
 * Parses a stat string like "50,000+", "30+", "4.9★", "100%" into numeric parts.
 */
function parseCounterValue(raw) {
  const str = String(raw || '').trim();
  const match = str.match(/^([^\d.-]*)([\d,.]+)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const hasComma = numStr.includes(',');
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  const target = parseFloat(numStr.replace(/,/g, ''));
  if (Number.isNaN(target)) return null;
  return { prefix, target, suffix, hasComma, decimals };
}

function formatCounterValue(val, { prefix, suffix, hasComma, decimals }) {
  let formatted = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
  if (hasComma) {
    const parts = formatted.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    formatted = parts.join('.');
  }
  return `${prefix}${formatted}${suffix}`;
}

/**
 * Scans `root` for data-reveal, data-reveal-grid, data-image-reveal,
 * data-parallax, data-underline, data-count, data-card-lift, and data-magnetic.
 */
export function initScrollAnimations(root) {
  if (!root || typeof window === 'undefined') return () => {};

  const mm = gsap.matchMedia();
  const cleanups = [];

  const ctx = gsap.context(() => {
    // 1. Reduced motion: opacity-only fades, no parallax/scrub/movement
    mm.add('(prefers-reduced-motion: reduce)', () => {
      const revealEls = root.querySelectorAll('[data-reveal], [data-reveal-grid] > *');
      revealEls.forEach((el) => {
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
    });

    // 2. Full motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Single element scroll reveals
      root.querySelectorAll('[data-reveal]').forEach((el) => {
        const delay = parseFloat(el.dataset.revealDelay || '0');
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: GSAP_CONFIG.REVEAL_DURATION,
            delay,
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

      // Batched grid/list reveals
      root.querySelectorAll('[data-reveal-grid]').forEach((grid) => {
        const items = Array.from(grid.children).filter(
          (child) => child.nodeType === 1 && !child.hasAttribute('data-reveal-ignore')
        );
        if (!items.length) return;
        gsap.set(items, { y: 40, opacity: 0 });
        ScrollTrigger.batch(items, {
          start: 'top 85%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: GSAP_CONFIG.REVEAL_DURATION,
              ease: 'power3.out',
              stagger: 0.1,
              overwrite: true,
              clearProps: 'transform,opacity',
            });
          },
        });
      });

      // Image scale reveal (1.15 -> 1 inside overflow-hidden wrapper)
      root.querySelectorAll('[data-image-reveal]').forEach((wrapper) => {
        const media = wrapper.querySelector('img, video') || wrapper;
        gsap.fromTo(
          media,
          { scale: 1.15 },
          {
            scale: 1,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // Subtle scrubbed parallax (-8% to +8%)
      root.querySelectorAll('[data-parallax]').forEach((el) => {
        const customShift = parseFloat(el.dataset.parallax || String(GSAP_CONFIG.PARALLAX_SHIFT));
        const shift = Number.isNaN(customShift) ? GSAP_CONFIG.PARALLAX_SHIFT : customShift;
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

      // Accent underline / divider draw left-to-right
      root.querySelectorAll('[data-underline]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // Stats / numbers count up from 0
      root.querySelectorAll('[data-count]').forEach((el) => {
        const raw = el.dataset.count || el.textContent;
        const parsed = parseCounterValue(raw);
        if (!parsed) return;

        const counter = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              val: parsed.target,
              duration: 1.1,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = formatCounterValue(counter.val, parsed);
              },
              onComplete: () => {
                el.textContent = raw;
              },
            });
          },
        });
      });
    });

    // 3. Desktop-only hover interactions (disabled on touch devices)
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      // Gentle card lift
      root.querySelectorAll('[data-card-lift]').forEach((card) => {
        const onEnter = () => {
          gsap.to(card, {
            y: -6,
            duration: 0.35,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };
        const onLeave = () => {
          gsap.to(card, {
            y: 0,
            duration: 0.4,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };
        card.addEventListener('mouseenter', onEnter);
        card.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('mouseenter', onEnter);
          card.removeEventListener('mouseleave', onLeave);
        });
      });

      // Magnetic buttons
      root.querySelectorAll('[data-magnetic]').forEach((btn) => {
        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          gsap.to(btn, {
            x: dx * 0.22,
            y: dy * 0.22,
            duration: 0.35,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };
        const onLeave = () => {
          gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };
        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          btn.removeEventListener('mousemove', onMove);
          btn.removeEventListener('mouseleave', onLeave);
        });
      });
    });
  }, root);

  // Refresh ScrollTrigger once fonts finish loading
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
    ctx.revert();
    mm.revert();
  };
}
