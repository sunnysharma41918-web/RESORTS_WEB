import React, { useEffect, useRef, useState } from 'react';
import lottie from 'lottie-web';
import travelAnimation from './travelanimation.json';

const MESSAGES = [
  'Opening the doors…',
  'Fetching your luggage…',
  'Making up your room…',
  'Welcome in!',
];

const DURATION = 5500;

const CSS = `
#ch-loader {
  position: fixed;
  inset: 0;
  z-index: 99;
  background: #ffffff;
  color: #4a3f3a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 20px;
  font-family: "Open Sans", "Segoe UI", system-ui, sans-serif;
  will-change: transform, opacity;
  transition: transform 1.15s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.8s ease;
}
#ch-loader.up {
  transform: translate3d(0, -102%, 0);
  pointer-events: none;
}
#ch-loader.up .ch-inner {
  opacity: 0;
  transform: translate3d(0, -14px, 0);
}
.ch-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  transition: opacity 0.45s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;
}
.ch-logo {
  display: block;
  width: min(160px, 38vw);
  height: auto;
  will-change: transform, opacity;
  animation: ch-logoin 0.85s cubic-bezier(0.22, 1, 0.36, 1) both, ch-breathe 3.4s 0.9s ease-in-out infinite;
}
@keyframes ch-logoin {
  from { opacity: 0; transform: scale(0.78) rotate(-8deg); }
  to { opacity: 1; transform: scale(1) rotate(0deg); }
}
@keyframes ch-breathe {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.035); }
}
.ch-lottie {
  width: min(360px, 84vw);
  aspect-ratio: 1352 / 1000;
  margin: -6px 0;
}
.ch-meter {
  width: min(320px, 80vw);
  text-align: center;
}
.ch-bar {
  height: 10px;
  border-radius: 999px;
  background: #e7f1e8;
  border: 2px solid #0b6417;
  overflow: hidden;
}
.ch-bar i {
  display: block;
  height: 100%;
  width: 100%;
  background: #0b6417;
  border-radius: 999px;
  transform: scaleX(0);
  transform-origin: left center;
  will-change: transform;
}
.ch-row {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 13px;
  font-weight: 700;
  color: #8a7b6c;
}
.ch-pct {
  color: #4a3f3a;
  font-variant-numeric: tabular-nums;
}
.ch-msg {
  transition: opacity 0.25s ease;
}
@media (prefers-reduced-motion: reduce) {
  .ch-logo {
    animation: none !important;
  }
  #ch-loader, .ch-inner {
    transition: none;
  }
}
`;

export default function Preloader({ onComplete, onExitStart }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [liftUp, setLiftUp] = useState(false);

  const lottieRef = useRef(null);
  const barRef = useRef(null);
  const pctRef = useRef(null);
  const finishedRef = useRef(false);
  const lastMsgIdxRef = useRef(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let loaded = document.readyState === 'complete';
    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener('load', onLoad);

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animInstance = null;
    if (lottieRef.current) {
      animInstance = lottie.loadAnimation({
        container: lottieRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: !reduce,
        animationData: travelAnimation,
      });
      animInstance.setSpeed(0.75);
    }

    const dur = reduce ? 600 : DURATION;
    const t0 = performance.now();
    let lastNow = t0;
    let displayVal = 1;
    let raf = 0;

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
      if (pctRef.current) pctRef.current.textContent = '100%';
      setMsgIndex(MESSAGES.length - 1);

      setTimeout(() => {
        setLiftUp(true);
        if (onExitStart) onExitStart();
        window.dispatchEvent(new CustomEvent('ch:preloader-exit'));
      }, 300);
      setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        if (onComplete) onComplete();
      }, 1450);
    };

    const tick = (now) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      const p = Math.min((now - t0) / dur, 1);
      // Smooth sine ease-in-out from 1% to 100%
      const eased = -(Math.cos(Math.PI * p) - 1) / 2;
      const targetVal = loaded ? 1 + eased * 99 : Math.min(1 + eased * 99, 94);

      // Frame-rate independent exponential smoothing so 1->100 never jumps
      const alpha = 1 - Math.exp(-8 * dt);
      displayVal += (targetVal - displayVal) * alpha;
      if (displayVal > 99.6 && p >= 1 && loaded) {
        displayVal = 100;
      }

      const rounded = Math.min(100, Math.max(1, Math.round(displayVal)));

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(displayVal / 100, 1)})`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${rounded}%`;
      }

      const nextMsgIdx = Math.min(MESSAGES.length - 1, Math.floor(rounded / 26));
      if (nextMsgIdx !== lastMsgIdxRef.current) {
        lastMsgIdxRef.current = nextMsgIdx;
        setMsgIndex(nextMsgIdx);
      }

      if (p >= 1 && loaded && rounded >= 100) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (animInstance) animInstance.destroy();
      window.removeEventListener('load', onLoad);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete, onExitStart]);

  return (
    <>
      <style>{CSS}</style>
      <div
        id="ch-loader"
        role="status"
        aria-live="polite"
        className={liftUp ? 'up' : ''}
      >
        <div className="ch-inner">
          <img
            className="ch-logo"
            alt="Country Holidays Hotels & Resorts"
            src="/logo.png"
          />
          <div className="ch-lottie" ref={lottieRef} aria-hidden="true" />
          <div className="ch-meter">
            <div className="ch-bar">
              <i ref={barRef} />
            </div>
            <div className="ch-row">
              <span className="ch-msg">{MESSAGES[msgIndex]}</span>
              <span className="ch-pct" ref={pctRef}>1%</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
