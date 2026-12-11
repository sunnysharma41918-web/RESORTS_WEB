import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, ArrowUpRight } from 'lucide-react';

/*
  TravelButton ("Takeoff")
  Place at: src/components/common/TravelButton.jsx

  Idea inspired by the hover-expand card on Uiverse.io by Admin12121
  (https://uiverse.io/Admin12121/plastic-goose-38, MIT License). The CSS and markup here are new:
  a sky-blue circle holding a plane grows to fill the whole pill, the plane takes off with a
  contrail, a boarding pass slides up, a "Booked" stamp thumps down and confetti bursts.

  Usage:
    <TravelButton to="/resorts" />                                   // router link
    <TravelButton href={whatsAppUrl} target="_blank" rel="noopener noreferrer" />
    <TravelButton onClick={openBooking} label="Book my trip" caption="Ready for takeoff?" />

  Works on hover, keyboard focus and touch. Respects prefers-reduced-motion (shows the final
  state instead of animating). All class names are prefixed "tvb-" so nothing can collide.
*/

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,500;1,400;1,500&display=swap');

.tvb {
  --h: 84px;
  --pad: 4px;
  position: relative;
  display: inline-flex;
  align-items: center;
  width: min(340px, 100%);
  height: var(--h);
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: #43322D;
  color: #FBF1E1;
  text-align: left;
  text-decoration: none;
  font-family: 'DM Sans', system-ui, sans-serif;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(67, 50, 45, 0.28);
  transition: transform .35s cubic-bezier(.22, 1, .36, 1), box-shadow .35s;
  -webkit-tap-highlight-color: transparent;
}
.tvb:is(:hover, :focus-visible) {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 18px 34px rgba(67, 50, 45, 0.35);
}
.tvb:focus-visible { outline: 3px solid #FF9F5A; outline-offset: 4px; }

/* label side */
.tvb-label {
  position: relative; z-index: 1; flex: 1; min-width: 0;
  display: flex; flex-direction: column; gap: 3px; line-height: 1.1;
  margin-left: calc(var(--h) + 8px);
}
.tvb-caption { font-size: 11px; opacity: .65; letter-spacing: .02em; }
.tvb-title { font-family: 'Playfair Display', Georgia, serif; font-style: italic; font-size: 22px; white-space: nowrap; }
.tvb-arrow {
  position: relative; z-index: 1; flex-shrink: 0;
  width: 36px; height: 36px; margin-right: 14px; border-radius: 50%;
  background: #FF9F5A; color: #43322D;
  display: flex; align-items: center; justify-content: center;
  transition: transform .3s;
}
.tvb:hover .tvb-arrow { transform: translate(2px, -2px); }

/* sky panel: circle at rest, grows to fill the pill */
.tvb-panel {
  position: absolute; z-index: 2;
  left: var(--pad); top: var(--pad);
  width: calc(var(--h) - var(--pad) * 2);
  height: calc(var(--h) - var(--pad) * 2);
  border-radius: 999px;
  background: linear-gradient(180deg, #6CCBF5 0%, #BDEBFB 100%);
  overflow: hidden;
  transition: width .55s cubic-bezier(.22, 1, .36, 1);
}
.tvb:is(:hover, :focus-visible) .tvb-panel { width: calc(100% - var(--pad) * 2); }

/* clouds */
.tvb-cloud { position: absolute; height: 10px; border-radius: 999px; background: rgba(255, 255, 255, .8); }
.tvb-cloud.c1 { left: 10px; top: 14px; width: 26px; }
.tvb-cloud.c2 { left: 38px; top: 54px; width: 20px; }
.tvb-cloud.c3 { left: 60px; top: 24px; width: 32px; opacity: 0; }
.tvb:is(:hover, :focus-visible) .tvb-cloud { animation: tvb-drift 3s linear infinite; opacity: 1; }
.tvb:is(:hover, :focus-visible) .tvb-cloud.c2 { animation-duration: 2.2s; animation-delay: -1s; }
.tvb:is(:hover, :focus-visible) .tvb-cloud.c3 { animation-duration: 3.8s; animation-delay: -2s; }
@keyframes tvb-drift { from { transform: translateX(380px); } to { transform: translateX(-120px); } }

/* plane + contrail */
.tvb-plane {
  position: absolute; z-index: 3;
  left: 24px; top: calc(50% - 14px);
  width: 28px; height: 28px; color: #43322D;
  animation: tvb-bob 2.6s ease-in-out infinite;
}
.tvb-plane svg { width: 100%; height: 100%; display: block; }
.tvb-plane::before {
  content: ''; position: absolute; right: 55%; top: 50%;
  width: 0; height: 3px; border-radius: 3px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .95));
  transform-origin: right center; transform: rotate(-45deg);
}
.tvb:is(:hover, :focus-visible) .tvb-plane { animation: tvb-takeoff 1.1s cubic-bezier(.55, 0, 1, .45) both; }
.tvb:is(:hover, :focus-visible) .tvb-plane::before { animation: tvb-trail 1.1s linear both; }
@keyframes tvb-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes tvb-takeoff {
  0%   { transform: translate(0, 0) scale(1); opacity: 1; }
  25%  { transform: translate(18px, 0) scale(1); opacity: 1; }
  100% { transform: translate(320px, -74px) scale(1.5); opacity: 0; }
}
@keyframes tvb-trail { 0%, 25% { width: 0; } 60% { width: 90px; } 100% { width: 120px; } }

/* boarding pass */
.tvb-pass {
  position: absolute; z-index: 4; inset: 0; margin: auto;
  width: min(228px, 74%); height: 56px;
  display: flex; overflow: hidden;
  border-radius: 8px; background: #FBF1E1; color: #43322D;
  box-shadow: 0 8px 16px rgba(0, 0, 0, .2);
  transform: translateY(140%);
}
.tvb-pass::after {
  content: ''; position: absolute; left: 10px; right: 10px; bottom: 4px; height: 5px; opacity: .55;
  background: repeating-linear-gradient(90deg, #43322D 0 2px, transparent 2px 4px);
}
.tvb-pass-main { flex: 1; min-width: 0; padding: 7px 10px 12px; display: flex; flex-direction: column; justify-content: center; }
.tvb-pass small { font-size: 9px; letter-spacing: .14em; text-transform: uppercase; opacity: .6; }
.tvb-pass b { font-family: 'Playfair Display', Georgia, serif; font-style: italic; font-weight: 500; font-size: 17px; line-height: 1.1; white-space: nowrap; }
.tvb-pass-stub {
  width: 52px; padding-bottom: 6px;
  border-left: 2px dashed rgba(67, 50, 45, .35);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.tvb-pass-stub b { font-size: 18px; }
.tvb:is(:hover, :focus-visible) .tvb-pass { animation: tvb-pass-up .9s cubic-bezier(.165, .84, .44, 1) .95s both; }
@keyframes tvb-pass-up {
  0%   { transform: translateY(140%) rotate(8deg); }
  60%  { transform: translateY(-8%) rotate(-5deg); }
  100% { transform: translateY(0) rotate(-3deg); }
}

/* stamp + confetti */
.tvb-stamp {
  position: absolute; z-index: 5; right: 56px; top: 7px;
  padding: 1px 9px; border: 2px solid #E8651A; border-radius: 6px;
  background: rgba(251, 241, 225, .9); color: #E8651A;
  font-family: 'Anton', Impact, sans-serif; font-size: 15px; letter-spacing: .08em; text-transform: uppercase;
  transform: rotate(-14deg); opacity: 0;
}
.tvb:is(:hover, :focus-visible) .tvb-stamp { animation: tvb-stamp .35s cubic-bezier(.2, 2, .4, 1) 1.75s both; }
@keyframes tvb-stamp {
  0%   { opacity: 0; transform: rotate(-14deg) scale(2.4); }
  100% { opacity: 1; transform: rotate(-14deg) scale(1); }
}
.tvb-burst { position: absolute; z-index: 6; right: 90px; top: 24px; width: 0; height: 0; }
.tvb-burst i { position: absolute; left: -3px; top: -3px; width: 6px; height: 6px; border-radius: 50%; background: var(--c); opacity: 0; }
.tvb:is(:hover, :focus-visible) .tvb-burst i { animation: tvb-confetti .75s ease-out 1.85s both; }
@keyframes tvb-confetti {
  0%   { opacity: 1; transform: translate(0, 0) scale(0); }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1); }
}

@media (max-width: 380px) {
  .tvb-title { font-size: 19px; }
  .tvb-caption { font-size: 10px; }
}

/* compact navbar variant */
.tvb.tvb--sm {
  --h: 44px;
  --pad: 3px;
  width: 215px;
  box-shadow: 0 6px 16px rgba(67, 50, 45, 0.24);
}
.tvb--sm .tvb-label { margin-left: calc(var(--h) + 6px); gap: 1px; }
.tvb--sm .tvb-caption { font-size: 9px; }
.tvb--sm .tvb-title { font-size: 14px; }
.tvb--sm .tvb-arrow { width: 26px; height: 26px; margin-right: 8px; }
.tvb--sm .tvb-plane { left: 10px; top: calc(50% - 9px); width: 18px; height: 18px; }
.tvb--sm .tvb-cloud.c1 { left: 6px; top: 8px; width: 16px; height: 6px; }
.tvb--sm .tvb-cloud.c2 { left: 18px; top: 28px; width: 14px; height: 6px; }
.tvb--sm .tvb-cloud.c3 { left: 34px; top: 14px; width: 20px; height: 6px; }
.tvb--sm .tvb-pass { width: 146px; height: 34px; border-radius: 6px; }
.tvb--sm .tvb-pass::after { left: 6px; right: 6px; bottom: 2px; height: 3px; }
.tvb--sm .tvb-pass-main { padding: 3px 7px 6px; }
.tvb--sm .tvb-pass small { font-size: 7px; letter-spacing: .1em; }
.tvb--sm .tvb-pass b { font-size: 11px; }
.tvb--sm .tvb-pass-stub { width: 34px; padding-bottom: 4px; }
.tvb--sm .tvb-pass-stub b { font-size: 11px; }
.tvb--sm .tvb-stamp { right: 22px; top: 3px; font-size: 10px; padding: 0 5px; border-width: 1.5px; }
.tvb--sm .tvb-burst { right: 44px; top: 14px; }

/* reduced motion: skip the show, just reveal the final state */
@media (prefers-reduced-motion: reduce) {
  .tvb, .tvb-panel, .tvb-arrow { transition: none; }
  .tvb-plane, .tvb-cloud { animation: none !important; }
  .tvb:is(:hover, :focus-visible) .tvb-plane { opacity: 0; animation: none; }
  .tvb:is(:hover, :focus-visible) .tvb-pass { animation: none; transform: rotate(-3deg); }
  .tvb:is(:hover, :focus-visible) .tvb-stamp { animation: none; opacity: 1; }
  .tvb-burst { display: none; }
}
`;

const CONFETTI = [
  { dx: '-26px', dy: '-30px', c: '#FFD966' },
  { dx: '0px', dy: '-38px', c: '#A8E86B' },
  { dx: '26px', dy: '-28px', c: '#FF9F5A' },
  { dx: '36px', dy: '-4px', c: '#FFD966' },
  { dx: '28px', dy: '24px', c: '#FBF1E1' },
  { dx: '0px', dy: '32px', c: '#FF9F5A' },
  { dx: '-28px', dy: '22px', c: '#A8E86B' },
  { dx: '-38px', dy: '-2px', c: '#FBF1E1' },
];

export default function TravelButton({
  label = 'Plan your getaway',
  caption = 'Ready for takeoff?',
  compact = false,
  to,
  href,
  className = '',
  children,
  ...rest
}) {
  let Tag = 'button';
  const props = { ...rest };

  if (to) {
    Tag = Link;
    props.to = to;
  } else if (href) {
    Tag = 'a';
    props.href = href;
  } else {
    props.type = props.type || 'button';
  }

  return (
    <>
      <style>{CSS}</style>
      <Tag {...props} aria-label={label} className={`tvb ${compact ? 'tvb--sm' : ''} ${className}`}>
        {/* Sky panel with the plane scene (decorative) */}
        <span className="tvb-panel" aria-hidden="true">
          <span className="tvb-cloud c1" />
          <span className="tvb-cloud c2" />
          <span className="tvb-cloud c3" />

          <span className="tvb-plane">
            <Plane strokeWidth={2} fill="currentColor" />
          </span>

          <span className="tvb-pass">
            <span className="tvb-pass-main">
              <small>Boarding pass</small>
              <b>Your next stay</b>
            </span>
            <span className="tvb-pass-stub">
              <small>Seat</small>
              <b>1A</b>
            </span>
          </span>

          <span className="tvb-stamp">Booked</span>
          <span className="tvb-burst">
            {CONFETTI.map((p, i) => (
              <i key={i} style={{ '--dx': p.dx, '--dy': p.dy, '--c': p.c }} />
            ))}
          </span>
        </span>

        {/* Label side */}
        <span className="tvb-label">
          <span className="tvb-caption">{caption}</span>
          <span className="tvb-title">{children || label}</span>
        </span>
        <span className="tvb-arrow" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </Tag>
    </>
  );
}
