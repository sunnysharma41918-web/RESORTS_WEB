import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../../../components/common/ScrollReveal';
import Flora from '../../../components/common/Flora';
import { useGsapPage } from '../../../hooks/useGsapAnimations';

/*
  FONTS (same as hero, add once globally):
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  Tailwind: fontFamily: { cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'] }

  LAYOUT
  1. Cream header row  (script label + big serif title + intro, divider line)
  2. Espresso band     (message + hiker cut-out + 3 colored stat cards)
  3. Cream footer row  (3 columns: story | highlights | actions)
*/

const STATS = [
  { tag: 'Hospitality', value: '5-Star', note: 'Rated', bg: 'bg-[#b9e36a]', rotate: 'lg:-rotate-2' },
  { tag: 'Destinations', value: '30+', note: 'Pan-India', bg: 'bg-[#f08a4b]', rotate: 'lg:rotate-2' },
  { tag: 'Happy Guests', value: '50,000+', note: 'And counting', bg: 'bg-[#f6c945]', rotate: 'lg:-rotate-1' },
];

const HIGHLIGHTS = [
  'Trusted Hospitality Brand',
  '24/7 Dedicated Concierge',
  'Holiday Memberships',
  'Bespoke Travel Circuits',
];

const script = { fontFamily: "'Caveat', cursive" };

// Put the PNG at /public/images/hiker-woman.png
const HIKER_IMAGE = '/images/hiker-woman.png';

export default function ResortStory() {
  const sectionRef = useRef(null);
  useGsapPage(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-label="Our story"
      className="bg-[#f6ecd9] text-[#3b2a26] font-sans px-2.5 sm:px-4 py-12 sm:py-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* 1. Header row */}
        <ScrollReveal direction="up">
          <div className="px-2 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <p className="text-2xl sm:text-3xl text-[#d97736] mb-1" style={script}>
                The heritage of country holidays
              </p>
              <h2 className="font-cormorant font-semibold text-4xl sm:text-6xl lg:text-[4.5rem] leading-[0.98] uppercase tracking-[0.01em]">
                Crafting living
                <span className="block italic font-medium normal-case">sanctuaries across India</span>
              </h2>
            </div>
            <p className="lg:col-span-4 text-sm text-[#6b574d] leading-relaxed font-light lg:pb-2">
              True luxury is not excess, but stillness, proportion and immersive natural beauty.
              Hospitality tailored to your rhythm.
            </p>
          </div>
          <div data-underline className="mt-8 mx-2 sm:mx-6 h-px bg-[#3b2a26]/25" />
        </ScrollReveal>

        {/* 2. Espresso band: hiker cut-out pops out of the top edge */}
        <ScrollReveal direction="up" delay={100}>
          <div className="relative mt-10 lg:mt-44">
            {/* Dark rounded background + decorative discs (clipped) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] overflow-hidden"
            >
              <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 -bottom-24 w-[520px] h-[520px] rounded-full bg-[#4a342e]" />
              <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 -bottom-44 w-[780px] h-[780px] rounded-full border border-[#f6ecd9]/15" />
              <Flora
                type="sunflower"
                className="absolute -top-10 -right-10 sm:-top-14 sm:-right-14 w-24 sm:w-36 lg:w-44 rotate-[15deg] opacity-100"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 px-5 sm:px-10 lg:px-14 text-[#f6ecd9]">
              {/* Left: message */}
              <div className="order-1 lg:col-span-4 pt-10 sm:pt-12 lg:py-14 space-y-5 lg:self-center">
                <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                  Making memories special
                </p>
                <h3 className="font-cormorant font-semibold text-4xl sm:text-5xl leading-[1.02]">
                  Every trail leads to <span className="italic font-medium">stillness</span>
                </h3>
                <p className="text-sm text-[#f6ecd9]/70 font-light leading-relaxed max-w-sm">
                  Wake up to mountain air, slow mornings and sanctuaries built around you. Pack
                  light, we handle the rest.
                </p>
                <Link
                  to="/resorts"
                  data-magnetic
                  className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#f6ecd9] text-[#3b2a26] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Plan your escape</span>
                  <span className="w-8 h-8 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </div>

              {/* Right: stat cards */}
              <div data-reveal-grid className="order-2 lg:order-3 lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-4 lg:py-14 lg:self-center">
                {STATS.map((s) => (
                  <div
                    key={s.tag}
                    data-card-lift
                    className={`${s.bg} ${s.rotate} text-[#3b2a26] rounded-xl sm:rounded-2xl p-3 sm:p-5 transition-transform duration-300 hover:rotate-0`}
                  >
                    <span className="inline-block text-[9px] sm:text-[10px] uppercase tracking-wider bg-white/60 rounded-full px-2 py-0.5 font-semibold">
                      {s.tag}
                    </span>
                    <div className="flex items-end justify-between mt-3 gap-2">
                      <p data-count={s.value} className="font-cormorant font-semibold text-xl sm:text-4xl leading-none">
                        {s.value}
                      </p>
                      <p className="hidden sm:block text-xl" style={script}>
                        {s.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Center: hiker cut-out, bottom-aligned with the band, rising above its top edge on desktop */}
              <div className="order-3 lg:order-2 lg:col-span-4 flex justify-center items-end">
                <img
                  src={HIKER_IMAGE}
                  alt="Hiker with a mustard backpack looking out over the view"
                  className="w-[78%] max-w-[340px] sm:max-w-[380px] lg:max-w-none lg:w-full h-auto lg:-mt-40 drop-shadow-[0_24px_28px_rgba(0,0,0,0.35)] select-none"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 3. Footer row: three columns */}
        <ScrollReveal direction="up" delay={150}>
          <div className="mt-12 px-2 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.28em] font-semibold text-[#3b2a26]/70">
                About our company
              </span>
              <h3 className="font-cormorant font-semibold text-3xl sm:text-4xl leading-tight">
                Country <span className="italic font-medium">Holidays</span>
              </h3>
              <p className="text-sm text-[#6b574d] leading-relaxed font-light">
                Country Holidays Hotels &amp; Resorts was created with a vision to make luxury
                holidays comfortable, memorable and accessible. We curate living architectural
                sanctuaries and bespoke holiday memberships across India.
              </p>
            </div>

            <ul className="text-[13px] md:pt-7">
              {HIGHLIGHTS.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2.5 py-3 border-b border-[#3b2a26]/20 first:border-t"
                >
                  <Check className="w-4 h-4 text-[#d97736] shrink-0 stroke-[2.2]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-start gap-5 md:pt-7">
              <Link
                to="/about"
                data-magnetic
                className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
              >
                <span>Read our story</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/resorts"
                data-link-underline
                className="text-xs uppercase tracking-[0.2em] font-semibold border-b border-[#3b2a26]/40 pb-0.5 hover:border-[#d97736] hover:text-[#d97736] transition-colors"
              >
                Explore destinations
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}