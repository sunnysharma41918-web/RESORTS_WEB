import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Lock } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT_INFO } from '../../data/contact';
import BrandLogo from '../common/BrandLogo';
import { useGsapPage } from '../../hooks/useGsapAnimations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Removed imports (not used in this design):
// RoyalOrnamentDivider, IndianJaaliBorder, RoyalBackgroundCurves, IndianArtBackground

/* ------------------------------------------------------------------ */
/* DESIGN TOKENS (Havanza palette)                                     */
/* ------------------------------------------------------------------ */
const CREAM = '#FBF1E1';
const ESPRESSO = '#43322D';
const ORANGE = '#E8651A';
const ORANGE_SOFT = '#FF9F5A';

const FONT_DISPLAY = "'Playfair Display', Georgia, serif";
const FONT_SCRIPT = "'Yellowtail', cursive";
const FONT_BODY = "'DM Sans', system-ui, sans-serif";

// Put footer.png in your public/images folder
const TRAVELER_IMG = '/images/footer.png';
// Optional: set a pool/water photo here to replace the drawn water texture
const POOL_IMG = '';

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

// TODO: replace the placeholder handles with your real profile URLs
const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: `https://wa.me/${(CONTACT_INFO.phoneRaw || '919899108543').replace(/[^0-9]/g, '')}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.16L2 22l4.98-1.52A9.94 9.94 0 1 0 12.04 2Zm5.8 14.08c-.24.68-1.4 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.05-2.52.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.25.61.85 2.09.92 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.58A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.12C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.58a3 3 0 0 0 2.12-2.12A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
      </svg>
    ),
  },
];

// Quick links shown as hairline rows (top right)
const quickLinks = [
  { label: 'Our Destinations', to: '/destinations' },
  { label: 'Offers & Packages', to: '/offers' },
  { label: 'Celebrations & Weddings', to: '/celebrations' },
  { label: 'Concierge Desk', to: '/contact' },
];

// Link rows with vertical dividers, left and right of the traveler
const exploreLinks = [
  { label: 'Discover Stays', to: '/' },
  { label: 'Royal Heritage', to: '/about' },
  { label: 'Visual Gallery', to: '/gallery' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Stay', to: '/terms' },
  { label: 'Cancellation Policy', to: '/cancellation-policy' },
];

const CASHFREE_PAY_URL = 'https://payments.cashfree.com/forms/countryholidays';
const CASHFREE_LOGO = 'https://cashfreelogo.cashfree.com/assets_images/cfbrand/cf_logo.svg';

/* ------------------------------------------------------------------ */
/* SMALL PIECES                                                        */
/* ------------------------------------------------------------------ */

function DividerRow({ items, align = 'start' }) {
  return (
    <ul className={`flex flex-wrap items-center gap-y-3 ${align === 'end' ? 'lg:justify-end' : ''}`}>
      {items.map(({ label, to }, i) => (
        <li
          key={to}
          className={`text-sm ${i > 0 ? 'border-l pl-5 ml-5' : ''}`}
          style={{ borderColor: `${ESPRESSO}55` }}
        >
          <Link to={to} data-link-underline className="transition-colors hover:text-[#E8651A]">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ColumnTitle({ children }) {
  return (
    <p className="text-2xl sm:text-[26px] leading-none mb-4" style={{ fontFamily: FONT_SCRIPT, color: ORANGE_SOFT }}>
      {children}
    </p>
  );
}

/* Drawn water texture so the strip works without a photo */
function WaterTexture() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="water-base" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1FA99B" />
          <stop offset="55%" stopColor="#2EC4B6" />
          <stop offset="100%" stopColor="#168C8C" />
        </linearGradient>
        <filter id="water-caustics" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.035" numOctaves="3" seed="7" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.1 1.1 1.1 0 -1.1"
          />
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#water-base)" />
      <rect width="100%" height="100%" filter="url(#water-caustics)" opacity="0.55" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* COMPONENT                                                           */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const footerRef = useRef(null);
  const brandTitleRef = useRef(null);
  useGsapPage(footerRef);

  useEffect(() => {
    const titleEl = brandTitleRef.current;
    if (!titleEl) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          titleEl,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: titleEl,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, titleEl);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <footer ref={footerRef} className="relative overflow-hidden" style={{ background: CREAM, color: ESPRESSO, fontFamily: FONT_BODY }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,500;1,400;1,500&family=Yellowtail&display=swap');
      `}</style>

      {/* ============================================================ */}
      {/* TOP: sign-off heading + quick link rows + explore links       */}
      {/* ============================================================ */}
      <div className="px-4 sm:px-8 lg:px-14 pt-16 sm:pt-20 lg:pt-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div>
              <p className="text-2xl sm:text-3xl -mb-1" style={{ fontFamily: FONT_SCRIPT, color: ORANGE }}>
                Thanks for visiting
              </p>
              <div className="overflow-hidden">
                <h2
                  ref={brandTitleRef}
                  className="italic leading-[1.05] max-w-[460px] lg:max-w-[520px]"
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 500,
                    fontSize: 'clamp(2.1rem, 3.6vw + 0.5rem, 3.75rem)',
                  }}
                >
                  Country Holidays Hotels &amp; Resorts.
                </h2>
              </div>
            </div>

            {/* Hairline quick links */}
            <ul className="w-full lg:max-w-[300px] lg:ml-auto border-t" style={{ borderColor: `${ESPRESSO}55` }}>
              {quickLinks.map(({ label, to }) => (
                <li key={to} className="border-b" style={{ borderColor: `${ESPRESSO}55` }}>
                  <Link
                    to={to}
                    className="group flex items-center justify-between lg:justify-end gap-4 py-3 text-sm transition-colors hover:text-[#E8651A]"
                  >
                    {label}
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Link rows flanking the traveler */}
          <div className="mt-10 lg:mt-14 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <DividerRow items={exploreLinks} />
            <DividerRow items={legalLinks} align="end" />
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* BRIDGE: traveler stands behind the water strip                */}
      {/* ============================================================ */}
      <div
        className="relative mt-6 px-4 sm:px-8 lg:px-14"
        style={{ background: `linear-gradient(to bottom, ${CREAM} 50%, ${ESPRESSO} 50%)` }}
      >
        <div className="max-w-7xl mx-auto relative mt-[180px] sm:mt-[210px] lg:mt-0">
          {/* Subtle 3D ground/water shadow beneath traveler */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 z-20 w-[180px] sm:w-[220px] lg:w-[260px] h-6 rounded-full bg-black/35 blur-lg"
          />

          <img
            src={TRAVELER_IMG}
            alt="Traveler with a backpack and camera"
            loading="lazy"
            className="absolute z-30 w-[220px] sm:w-[265px] lg:w-[310px] h-auto left-1/2 -translate-x-1/2 bottom-0 pointer-events-none select-none drop-shadow-[0_24px_34px_rgba(18,12,8,0.48)]"
            style={{ transform: 'translateX(-50%) perspective(900px) translateZ(24px)' }}
          />

          <div
            className="relative z-20 h-[150px] sm:h-[190px] lg:h-[230px] overflow-hidden"
            style={{
              clipPath: 'polygon(0 14%, 4% 0, 100% 0, 100% 100%, 0 100%)',
              background: '#2EC4B6',
            }}
          >
            {POOL_IMG ? (
              <img src={POOL_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <WaterTexture />
            )}
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* BOTTOM: brand, contact, payment, seal                         */}
      {/* ============================================================ */}
      <div className="px-4 sm:px-8 lg:px-14 pt-14 pb-8" style={{ background: ESPRESSO, color: CREAM }}>
        <div className="max-w-7xl mx-auto">
          <div data-reveal-grid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1fr_auto] gap-12 lg:gap-14">
            {/* Brand + socials */}
            <div>
              <Link
                to="/"
                className="inline-flex items-center justify-center p-3 rounded-full transition-opacity hover:opacity-90"
                style={{ background: CREAM }}
              >
                <BrandLogo size="lg" animated={true} />
              </Link>

              <p className="mt-5 text-sm leading-relaxed opacity-80 max-w-sm">
                A high-altitude architectural sanctuary dedicated to the unhurried life. Set high along the
                mountain ridge where royal heritage and tranquility are preserved.
              </p>
            </div>

            {/* Contact */}
            <div>
              <ColumnTitle>Concierge desk</ColumnTitle>
              <dl className="space-y-4 text-sm leading-relaxed">
                <div>
                  <dt className="text-xs opacity-65">Telephone</dt>
                  <dd>
                    <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="font-medium transition-colors hover:text-[#FF9F5A]">
                      {CONTACT_INFO.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs opacity-65">Email</dt>
                  <dd>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="font-medium transition-colors hover:text-[#FF9F5A] break-all">
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs opacity-65">Registered and operational office</dt>
                  <dd>
                    <span className="font-medium block">{CONTACT_INFO.legalEntityName}</span>
                    <span className="opacity-80 block mt-0.5">{CONTACT_INFO.address}</span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Payment */}
            <div>
              <ColumnTitle>Pay online</ColumnTitle>
              <a
                href={CASHFREE_PAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pay now via Cashfree"
                className="inline-block rounded-[10px] transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F5A]"
              >
                <div
                  className="flex items-center bg-black border rounded-[10px] px-2.5 py-1.5 w-fit cursor-pointer"
                  style={{ borderColor: `${CREAM}40` }}
                >
                  <img src={CASHFREE_LOGO} alt="Cashfree" className="w-[26px] h-[26px] shrink-0" />
                  <div className="flex flex-col items-start justify-center ml-2 mr-1">
                    <span className="text-white text-xs font-semibold leading-tight mb-0.5">Pay Now</span>
                    <span className="text-white/90 text-[8.5px] leading-none whitespace-nowrap">
                      Powered By Cashfree
                      <img src={CASHFREE_LOGO} alt="" className="w-[11px] h-[11px] inline-block align-middle ml-[3px]" />
                    </span>
                  </div>
                </div>
              </a>
              <p className="mt-3 flex items-center gap-1.5 text-xs opacity-70">
                <Lock className="w-3 h-3" />
                100% secure payment
              </p>
            </div>

            {/* Follow on: Social Media Accounts */}
            <div className="lg:justify-self-end">
              <ColumnTitle>Follow on</ColumnTitle>
              <ul className="space-y-3 text-sm">
                {socialLinks.map(({ name, href, icon }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 transition-colors hover:text-[#FF9F5A]"
                    >
                      <span
                        className="w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#FF9F5A] group-hover:text-[#43322D] group-hover:border-[#FF9F5A]"
                        style={{ borderColor: `${CREAM}55` }}
                      >
                        {icon}
                      </span>
                      <span>{name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div
            className="mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-75"
            style={{ borderColor: `${CREAM}33` }}
          >
            <p>
              {CONTACT_INFO.legalEntityName} © {new Date().getFullYear()}. All rights reserved.
            </p>
            <Link to="/admin" className="transition-colors hover:text-[#FF9F5A]">
              Admin portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}