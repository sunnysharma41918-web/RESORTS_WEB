import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';
import Flora from '../../components/common/Flora';
import LearnMoreButton from '../../components/common/LearnMoreButton';
import MagneticButton from '../../components/common/MagneticButton';
import EditorialHeritageStamp from '../../components/common/EditorialHeritageStamp';
import { getWhatsAppBookingUrl } from '../../data/contact';
import { useGsapPage, useHeroIntro } from '../../hooks/useGsapAnimations';

/* ------------------------------------------------------------------ */
/* DESIGN TOKENS (Havanza palette)                                     */
/* ------------------------------------------------------------------ */
const CREAM = '#FBF1E1';
const ESPRESSO = '#43322D';
const ORANGE = '#E8651A';
const ORANGE_SOFT = '#FF9F5A';
const YELLOW = '#FFD966';
const SKY = '#6CCBF5';

const FONT_HEAD = "'Anton', 'Impact', sans-serif";
const FONT_DISPLAY = "'Playfair Display', Georgia, serif";
const FONT_SCRIPT = "'Yellowtail', cursive";
const FONT_BODY = "'DM Sans', system-ui, sans-serif";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const GROWTH_STATS = [
  {
    value: '30+',
    label: 'Royal destinations',
    detail: 'Across North, South & Coastal India',
    graphic: '/images/metrics/metric_destinations.jpg',
    alt: 'Royal Heritage Palaces & Resorts',
  },
  {
    value: '50K+',
    label: 'Delighted families',
    detail: 'Creating timeless vacation memories',
    graphic: '/images/metrics/metric_families.jpg',
    alt: 'Happy Families on Royal Vacation',
  },
  {
    value: '100%',
    label: 'Bespoke itineraries',
    detail: 'Handcrafted for every traveler',
    graphic: '/images/metrics/metric_itineraries.jpg',
    alt: 'Bespoke Travel Compass & Route Map',
  },
  {
    value: '4.9★',
    label: 'Guest rating',
    detail: 'From over 12,000+ verified reviews',
    graphic: '/images/metrics/metric_rating.jpg',
    alt: '5-Star Excellence Award Trophy',
  },
];

const HIGHLIGHTS = ['Warm hospitality', '30+ royal retreats', '24/7 dedicated care'];

/* ------------------------------------------------------------------ */
/* SMALL PIECES                                                        */
/* ------------------------------------------------------------------ */

function Pill({ as: Tag = 'a', dark = true, light = false, children, ...props }) {
  return (
    <Tag
      {...props}
      className="group inline-flex items-center gap-2 pl-6 pr-5 py-3 rounded-full text-sm font-medium border transition-transform hover:-translate-y-0.5 cursor-pointer"
      style={{
        background: light ? CREAM : dark ? ESPRESSO : 'transparent',
        color: light ? ESPRESSO : dark ? CREAM : ESPRESSO,
        borderColor: light ? CREAM : ESPRESSO,
      }}
    >
      {children}
    </Tag>
  );
}

const ArrowIcon = () => (
  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
);

function Bird({ className = '', style }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 26" className={`absolute pointer-events-none ${className}`} style={style}>
      <path d="M2 15C14 2 26 5 32 15C38 5 50 2 62 15C50 10 40 13 32 24C24 13 14 10 2 15Z" fill={CREAM} opacity="0.55" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function About() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  useHeroIntro(heroRef, true);
  useGsapPage(pageRef);

  return (
    <div ref={pageRef} className="w-full overflow-hidden" style={{ background: CREAM, color: ESPRESSO, fontFamily: FONT_BODY }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,500;1,400;1,500&family=Yellowtail&display=swap');

        /* Dark rounded hero panel */
        .about-panel { border-radius: 1.75rem; }
        @media (min-width: 1024px) {
          .about-panel { border-radius: 2.5rem; }
        }
      `}</style>

      {/* ============================================================ */}
      {/* 1. HERO (full-bleed editorial hero matching Home & Banquet)  */}
      {/* ============================================================ */}
      <div className="relative bg-[#f6ecd9] px-[10px] sm:px-4 pt-3 sm:pt-4 pb-6 sm:pb-10 select-none">
        <section
          ref={heroRef}
          aria-label="About us hero"
          className="relative min-h-[540px] sm:min-h-[calc(100dvh-32px)] lg:h-[calc(100dvh-32px)] lg:max-h-[840px] rounded-[22px] md:rounded-[32px] overflow-hidden bg-[#241916] text-[#f6ecd9] pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-8 flex flex-col justify-between"
        >
          <img
            data-parallax="6"
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85"
            alt="Country Holidays palace architecture"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#241916]/85 via-[#241916]/45 to-[#241916]/90 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#241916]/80 via-[#241916]/30 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <Flora
            type="sunflower"
            className="absolute -top-8 -right-8 sm:-top-10 sm:-right-10 w-24 sm:w-36 lg:w-44 rotate-[14deg] opacity-100 z-0"
          />

          <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 flex flex-col justify-center">
            <div className="max-w-5xl">
              <p
                data-hero-sub
                className="flex items-center gap-3 text-2xl sm:text-3xl text-[#f08a4b]"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                <span data-underline className="hidden sm:block w-12 h-px bg-[#f08a4b]" aria-hidden="true" />
                The story of Country Holidays Hotels &amp; Resorts
              </p>
              <h1
                data-hero-title
                className="mt-2 font-cormorant font-semibold uppercase text-[2.4rem] sm:text-5xl lg:text-[4.25rem] xl:text-[4.75rem] leading-[0.98] tracking-[0.01em] text-[#f6ecd9]"
              >
                Where memories begin
                <span className="block italic font-medium normal-case text-[#f6ecd9]/95 mt-1">
                  &amp; comfort lives.
                </span>
              </h1>
              <p
                data-hero-sub
                className="mt-4 max-w-xl text-sm sm:text-base text-[#f6ecd9]/85 leading-relaxed font-light"
              >
                Founded on the belief that true luxury is not excess, but stillness, royal proportion
                and warm Indian hospitality across 30+ living architectural sanctuaries.
              </p>

              <div data-hero-cta className="mt-6 sm:mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <div data-magnetic>
                  <LearnMoreButton to="/destinations" label="Learn More" variant="light" />
                </div>
                <a
                  href="#about-stats"
                  data-link-underline
                  className="text-xs uppercase tracking-[0.2em] font-semibold text-[#f6ecd9] border-b border-[#f6ecd9]/45 pb-0.5 hover:border-[#f08a4b] hover:text-[#f08a4b] transition-colors"
                >
                  Our journey
                </a>
              </div>
            </div>
          </div>

          <style>{`
            @keyframes abZoom { from { transform: scale(1); } to { transform: scale(1.07); } }
            .animate-abZoom { animation: abZoom 18s ease-out forwards; }
            @media (prefers-reduced-motion: reduce) { .animate-abZoom { animation: none !important; } }
          `}</style>
        </section>
      </div>

      {/* ============================================================ */}
      {/* 2. STATS: cream, four columns split by hairlines              */}
      {/* ============================================================ */}
      <section id="about-stats" className="px-4 sm:px-8 lg:px-14 py-14 sm:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div data-reveal-grid className="grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: `${ESPRESSO}40` }}>
            {GROWTH_STATS.map((stat) => (
              <div key={stat.label} data-card-lift className="p-6 sm:p-8" style={{ background: CREAM }}>
                <div data-image-reveal className="w-14 h-14 rounded-full overflow-hidden border-2" style={{ borderColor: ESPRESSO }}>
                  <img
                    src={stat.graphic}
                    alt={stat.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p
                  data-count={stat.value}
                  className="mt-5 italic text-4xl sm:text-5xl leading-none"
                  style={{ fontFamily: FONT_DISPLAY, color: ORANGE }}
                >
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-medium">{stat.label}</p>
                <p className="mt-1 text-xs leading-snug opacity-70">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. FINAL CTA: yellow panel, text left, seal right             */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-8 lg:px-14 pb-20 sm:pb-28">
        <div
          data-reveal
          className="max-w-7xl mx-auto rounded-sm p-8 sm:p-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] items-center"
          style={{ background: YELLOW }}
        >
          <div>
            <p className="text-2xl sm:text-3xl -mb-1" style={{ fontFamily: FONT_SCRIPT, color: ORANGE }}>
              Invitation to luxury
            </p>
            <h2
              className="uppercase leading-[0.95] tracking-tight"
              style={{ fontFamily: FONT_HEAD, fontSize: 'clamp(2.5rem, 6vw, 5.25rem)' }}
            >
              Experience
            </h2>
            <p
              className="italic leading-none mt-1"
              style={{ fontFamily: FONT_DISPLAY, fontSize: 'clamp(2.1rem, 5vw, 4.5rem)' }}
            >
              the royal difference.
            </p>

            <p className="mt-6 max-w-xl text-[15px] sm:text-base leading-relaxed">
              Step into a world of comfort, heartfelt hospitality and unforgettable memories. Book your stay or plan
              your next celebration with our personal concierge today.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <MagneticButton>
                <Pill
                  href={getWhatsAppBookingUrl(
                    'Hello Country Holidays Hotels & Resorts, I would like to know more about your bespoke memberships and stays.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on WhatsApp
                  <ArrowIcon />
                </Pill>
              </MagneticButton>

              <MagneticButton>
                <Pill as={Link} to="/contact" dark={false}>
                  <Phone className="w-4 h-4" />
                  Contact concierge
                </Pill>
              </MagneticButton>
            </div>
          </div>

          {/* Seal + highlight rows */}
          <div className="flex flex-col items-center lg:items-end gap-8">
            <EditorialHeritageStamp size={160} centerText="CHHR" text="COUNTRY HOLIDAYS • HOTELS & RESORTS • " />

            <ul className="w-full max-w-[300px] border-t" style={{ borderColor: `${ESPRESSO}55` }}>
              {HIGHLIGHTS.map((h) => (
                <li
                  key={h}
                  className="py-3 border-b text-lg italic text-center lg:text-right"
                  style={{ borderColor: `${ESPRESSO}55`, fontFamily: FONT_DISPLAY }}
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}