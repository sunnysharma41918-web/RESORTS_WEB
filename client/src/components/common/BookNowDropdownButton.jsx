import React, { useState, useRef, useEffect } from 'react';
import { getWhatsAppBookingUrl } from '../../data/contact';

const CSS = `
.bk-wrap {
  position: relative;
  width: 224px;
}

/* dropdown list (opens downward from navbar) */
.bk-list {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 268px;
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
  transform-origin: 50% 0%;
  background: #fbf5e8;
  color: #3b2a26;
  border: 2px solid #f6c945;
  border-radius: 14px;
  box-shadow: 0 12px 28px rgba(59, 42, 38, 0.24);
  pointer-events: none;
  z-index: 60;
  transition: max-height 0.4s cubic-bezier(0.3, 1.2, 0.5, 1), opacity 0.2s, transform 0.35s cubic-bezier(0.3, 1.3, 0.5, 1);
}
.bk-list.open {
  max-height: 240px;
  opacity: 1;
  transform: none;
  pointer-events: auto;
}
.bk-opt {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 14px;
  background: none;
  border: 0;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s, padding-left 0.2s;
}
.bk-list.open .bk-opt {
  animation: bk-rowin 0.35s both;
  animation-delay: calc(var(--i) * 70ms + 80ms);
}
@keyframes bk-rowin {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
.bk-opt.sel,
.bk-opt:hover {
  background: #fff2d0;
  padding-left: 19px;
}
.bk-ico {
  font-size: 22px;
  width: 30px;
  text-align: center;
}
.bk-t {
  line-height: 1.2;
}
.bk-t b {
  display: block;
  font-size: 14px;
  font-weight: 700;
}
.bk-t small {
  color: #6b574d;
  font-size: 11px;
  font-weight: 600;
}

/* the button */
.bk-cta {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 44px;
  background: #fbf5e8;
  color: #3b2a26;
  border: 2px solid #f6c945;
  border-radius: 14px;
  font: 800 13px "Open Sans", "Segoe UI", system-ui, sans-serif;
  cursor: pointer;
  box-shadow: 0 5px 14px rgba(150, 100, 0, 0.22);
  transition: color 0.3s, transform 0.15s;
  animation: bk-pop 0.6s cubic-bezier(0.3, 1.5, 0.5, 1) both;
}
@keyframes bk-pop {
  from { transform: scale(0.85); opacity: 0; }
  to { transform: none; opacity: 1; }
}
.bk-cta:active {
  transform: scale(0.97);
}
.bk-fill {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  background: #f6c945;
  clip-path: circle(0 at 100% 50%);
  pointer-events: none;
}
.bk-lbl {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 32px 0 46px;
  text-align: center;
  line-height: 1.1;
  white-space: nowrap;
  transition: opacity 0.18s, transform 0.18s;
}
.bk-lbl.out {
  opacity: 0;
  transform: translateY(-8px);
}
.bk-lbl.sm {
  font-size: 11px;
}
.bk-chev {
  position: absolute;
  z-index: 1;
  right: 12px;
  width: 15px;
  height: 15px;
  transition: transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1), opacity 0.2s;
}
.bk-cta.open .bk-chev,
.bk-cta.picked .bk-chev {
  transform: rotate(180deg);
}
.bk-cta.done {
  color: #3b2a26;
}
.bk-cta.done .bk-chev {
  opacity: 0;
}
.bk-tick {
  width: 18px;
  height: 18px;
  flex: none;
}
.bk-tick path {
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  animation: bk-draw 0.4s 0.1s ease-out forwards;
}
@keyframes bk-draw {
  to { stroke-dashoffset: 0; }
}

/* luggage */
.bk-bag {
  position: absolute;
  z-index: 2;
  left: 10px;
  top: 5px;
  height: 30px;
  width: auto;
  transform-origin: 50% 100%;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.25));
  pointer-events: none;
}
.bk-bag.idle {
  animation: bk-idle 4s ease-in-out infinite;
}
.bk-bag.hop {
  animation: bk-hop 0.6s ease-out;
}
@keyframes bk-idle {
  0%, 80%, 100% { transform: none; }
  86% { transform: rotate(-8deg); }
  92% { transform: rotate(6deg); }
  96% { transform: rotate(-3deg); }
}
@keyframes bk-hop {
  0%, 100% { transform: none; }
  35% { transform: translateY(-8px) rotate(-7deg); }
  65% { transform: rotate(4deg); }
}

/* confetti */
.bk-dot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  z-index: 3;
  pointer-events: none;
}

.bk-cta:focus-visible,
.bk-opt:focus-visible {
  outline: 3px solid #d97736;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .bk-wrap * {
    animation: none !important;
    transition: none !important;
  }
}
`;

const OPTIONS = [
  {
    id: 'Hotel',
    icon: '\u{1F3E8}',
    sub: 'Rooms & suites',
    link: getWhatsAppBookingUrl('Hello Country Holidays Hotels & Resorts, I would like to book a Hotel room or suite.'),
  },
  {
    id: 'Resort',
    icon: '\u{1F334}',
    sub: 'Stay, spa & leisure',
    link: getWhatsAppBookingUrl('Hello Country Holidays Hotels & Resorts, I would like to book a Resort stay.'),
  },
  {
    id: 'Banquet',
    icon: '\u{1F389}',
    sub: 'Weddings & events',
    link: getWhatsAppBookingUrl('Hello Country Holidays Hotels & Resorts, I would like to book a Banquet event.'),
  },
];

export default function BookNowDropdownButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [done, setDone] = useState(false);
  const [labelMode, setLabelMode] = useState('default'); // 'default' | 'picked' | 'confirmed' | 'opening'
  const [labelOut, setLabelOut] = useState(false);
  const [bagState, setBagState] = useState('idle'); // 'idle' | 'hop' | 'rolling'

  const wrapRef = useRef(null);
  const ctaRef = useRef(null);
  const bagRef = useRef(null);
  const fillRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const triggerHop = () => {
    setBagState('hop');
  };

  const transitionLabel = (nextMode) => {
    setLabelOut(true);
    setTimeout(() => {
      setLabelMode(nextMode);
      setLabelOut(false);
    }, 180);
  };

  const openBooking = (targetUrl) => {
    if (!targetUrl) return;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const burst = () => {
    const wrap = wrapRef.current;
    const cta = ctaRef.current;
    if (!wrap || !cta) return;
    const cols = ['#ffffff', '#f6c945', '#d97736', '#8fd3ec', '#b9e36a'];
    const cx = cta.offsetLeft + cta.offsetWidth / 2;
    const cy = cta.offsetTop + cta.offsetHeight / 2;

    for (let i = 0; i < 16; i += 1) {
      const d = document.createElement('span');
      d.className = 'bk-dot';
      d.style.left = `${cx}px`;
      d.style.top = `${cy}px`;
      d.style.background = cols[i % cols.length];
      wrap.appendChild(d);
      const a = (Math.PI * 2 * i) / 16;
      const r = 50 + Math.random() * 50;
      const anim = d.animate(
        [
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          {
            transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r - 14}px) rotate(${
              Math.random() * 360
            }deg) scale(.4)`,
            opacity: 0,
          },
        ],
        { duration: 800 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)' }
      );
      anim.onfinish = () => d.remove();
    }
  };

  const handleSelect = (option) => {
    setChosen(option);
    setIsOpen(false);
    transitionLabel('picked');
    triggerHop();
  };

  const confirmBooking = () => {
    if (!chosen) return;
    setDone(true);
    setBagState('rolling');
    setLabelOut(true);

    const cta = ctaRef.current;
    const bag = bagRef.current;
    const fill = fillRef.current;
    const dist = cta && bag ? cta.clientWidth - (bag.offsetWidth || 30) - 24 : 150;

    if (bag && bag.animate) {
      const run = bag.animate(
        [
          { transform: 'translateX(0) rotate(0)' },
          { transform: `translateX(${dist * 0.25}px) rotate(-8deg) translateY(-2px)`, offset: 0.25 },
          { transform: `translateX(${dist * 0.5}px) rotate(5deg)`, offset: 0.5 },
          { transform: `translateX(${dist * 0.75}px) rotate(-8deg) translateY(-2px)`, offset: 0.75 },
          { transform: `translateX(${dist}px) rotate(0)` },
        ],
        { duration: 1400, easing: 'ease-in-out', fill: 'forwards' }
      );
      run.onfinish = () => {
        if (fill && fill.animate) {
          fill.animate(
            [{ clipPath: 'circle(0 at 100% 50%)' }, { clipPath: 'circle(160% at 100% 50%)' }],
            { duration: 520, easing: 'ease-out', fill: 'forwards' }
          );
        }
        setTimeout(() => {
          run.cancel();
          triggerHop();
          burst();
          setLabelMode('confirmed');
          setLabelOut(false);
        }, 260);
        setTimeout(() => {
          transitionLabel('opening');
          setTimeout(() => openBooking(chosen.link), 1500);
        }, 1900);
      };
    } else {
      openBooking(chosen.link);
    }
  };

  const handleCtaClick = () => {
    if (done) {
      openBooking(chosen?.link);
      return;
    }
    if (chosen && !isOpen) {
      confirmBooking();
      return;
    }
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (nextOpen) triggerHop();
  };

  return (
    <div className="bk-wrap" ref={wrapRef}>
      <style>{CSS}</style>

      <div className={`bk-list ${isOpen ? 'open' : ''}`} role="listbox" aria-label="Booking type">
        {OPTIONS.map((o, i) => (
          <button
            key={o.id}
            type="button"
            role="option"
            aria-selected={chosen?.id === o.id}
            style={{ '--i': i }}
            className={`bk-opt ${chosen?.id === o.id ? 'sel' : ''}`}
            onClick={() => handleSelect(o)}
          >
            <span className="bk-ico">{o.icon}</span>
            <span className="bk-t">
              <b>{o.id}</b>
              <small>{o.sub}</small>
            </span>
          </button>
        ))}
      </div>

      <button
        ref={ctaRef}
        type="button"
        aria-expanded={isOpen}
        onClick={handleCtaClick}
        className={`bk-cta ${isOpen ? 'open' : ''} ${chosen && !done ? 'picked' : ''} ${
          done ? 'done' : ''
        }`}
      >
        <span className="bk-fill" ref={fillRef} />
        <img
          ref={bagRef}
          className={`bk-bag ${bagState === 'idle' ? 'idle' : ''} ${
            bagState === 'hop' ? 'hop' : ''
          }`}
          alt=""
          src="/images/luggage.png"
          onError={(e) => {
            e.currentTarget.style.opacity = '0';
          }}
          onAnimationEnd={() => {
            if (bagState === 'hop') setBagState('idle');
          }}
        />
        <span
          className={`bk-lbl ${labelOut ? 'out' : ''} ${labelMode === 'opening' ? 'sm' : ''}`}
        >
          {labelMode === 'default' && 'Book now'}
          {labelMode === 'picked' && `Confirm ${chosen?.id}`}
          {labelMode === 'confirmed' && (
            <>
              <svg
                className="bk-tick"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12.5l5 5L20 6.5" />
              </svg>
              <span>Confirmed!</span>
            </>
          )}
          {labelMode === 'opening' && `Opening ${chosen?.id}…`}
        </span>
        <svg
          className="bk-chev"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 9l7 7 7-7" />
        </svg>
      </button>
    </div>
  );
}
