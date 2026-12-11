import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Users, Sparkles } from 'lucide-react';
import ScrollReveal from '../../components/common/ScrollReveal';
import Flora from '../../components/common/Flora';
import { BANQUET_SPECIALIZATIONS } from '../../data/banquetSpecializations';
import { getWhatsAppBookingUrl } from '../../data/contact';
import { useGsapPage, useHeroIntro } from '../../hooks/useGsapAnimations';

/*
  PAGE LAYOUT (Havanza editorial style, "new era" version)
  1. Immersive hero     (full-bleed looping video, giant serif title, glass stats bar)
  2. Occasion bento     (one large featured card + smaller cards in a bento grid; videos play on hover)
  3. Framed CTA band    (espresso band with an inner hairline frame)
*/

const script = { fontFamily: "'Caveat', cursive" };
const pad = (n) => String(n).padStart(2, '0');

// Bento placement on large screens (index matches BANQUET_SPECIALIZATIONS order)
const BENTO = [
  'lg:col-span-2 lg:row-span-2',
  '',
  '',
  '',
  '',
  'lg:col-span-2',
  'lg:col-span-2',
];

function OccasionCard({ spec, idx, featured = false }) {
  const IconComp = spec.icon;
  const videoRef = useRef(null);
  const play = () => videoRef.current?.play?.()?.catch?.(() => { });
  const pause = () => videoRef.current?.pause?.();

  return (
    <Link
      to={`/banquet/${spec.id}`}
      onMouseEnter={play}
      onMouseLeave={featured ? undefined : pause}
      onFocus={play}
      onBlur={featured ? undefined : pause}
      className="group relative block h-full min-h-[300px] lg:min-h-0 overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#241916] shadow-[0_14px_34px_rgba(59,42,38,0.18)] hover:shadow-[0_26px_50px_rgba(59,42,38,0.28)] hover:-translate-y-1 transition-all duration-500"
    >
      <video
        ref={videoRef}
        src={spec.video}
        poster={spec.image}
        muted
        loop
        playsInline
        autoPlay={featured}
        preload={featured ? 'metadata' : 'none'}
        aria-label={`${spec.title} preview video`}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#241916]/90 via-[#241916]/25 to-[#241916]/30 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top row */}
      <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-3">
        <span
          className={`${spec.accent} text-[#3b2a26] rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5`}
        >
          <IconComp className="w-3 h-3" />
          {pad(idx + 1)}
        </span>
        <span className="w-10 h-10 rounded-full bg-[#f6ecd9]/90 group-hover:bg-[#d97736] text-[#3b2a26] group-hover:text-[#f6ecd9] flex items-center justify-center shrink-0 transition-colors duration-300">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#f6ecd9]">
        <p className="text-xl sm:text-2xl text-[#f08a4b] leading-none" style={script}>
          {spec.tagline}
        </p>
        <h3
          className={`mt-1 font-cormorant font-semibold leading-[1] ${featured ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-3xl'
            }`}
        >
          {spec.title}
        </h3>
        {featured && (
          <p className="mt-3 max-w-md text-sm text-[#f6ecd9]/80 font-light leading-relaxed line-clamp-2">
            {spec.description}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] uppercase tracking-wider font-semibold">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f6ecd9]/15 backdrop-blur-sm px-2.5 py-1">
            <Users className="w-3 h-3" />
            {spec.capacity}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f6ecd9]/15 backdrop-blur-sm px-2.5 py-1 max-w-full">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">{spec.locations}</span>
          </span>
        </div>
      </div>

      {/* Accent strip */}
      <span
        className={`absolute left-0 right-0 bottom-0 h-1.5 ${spec.accent} origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}
        aria-hidden="true"
      />
    </Link>
  );
}

export default function Banquet() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  useHeroIntro(heroRef, true);
  useGsapPage(pageRef);

  return (
    <div ref={pageRef} className="w-full bg-[#f6ecd9] text-[#3b2a26] overflow-hidden font-sans selection:bg-[#d97736] selection:text-white">
      {/* 1. IMMERSIVE HERO */}
      <div className="relative bg-[#f6ecd9] px-[10px] sm:px-4 pt-3 sm:pt-4 pb-6 sm:pb-10 select-none">
        <section
          ref={heroRef}
          aria-label="Banquet hero"
          className="relative min-h-[540px] sm:min-h-[calc(100dvh-32px)] lg:h-[calc(100dvh-32px)] lg:max-h-[840px] rounded-[22px] md:rounded-[32px] overflow-hidden bg-[#241916] text-[#f6ecd9] pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-8 flex flex-col justify-between"
        >
          {/* Background image */}
          <img
            data-parallax="6"
            src="/images/Banquet.jpg"
            alt="Country Holidays Royal Banquet"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#241916]/80 via-[#241916]/40 to-[#241916]/90 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#241916]/70 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <Flora
            type="lotus"
            className="absolute -top-8 -right-8 sm:-top-10 sm:-right-10 w-24 sm:w-36 lg:w-44 rotate-[14deg] opacity-100 z-0"
          />

          <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 flex flex-col justify-center">
            <div>
              <p data-hero-sub className="flex items-center gap-3 text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                <span data-underline className="hidden sm:block w-12 h-px bg-[#f08a4b]" aria-hidden="true" />
                Premium banquet services
              </p>
              <h1 data-hero-title className="mt-2 font-cormorant font-semibold uppercase text-[2.75rem] sm:text-6xl lg:text-[5.25rem] xl:text-[6.25rem] leading-[0.92] tracking-[0.01em]">
                Banquet &amp;
                <span className="block italic font-medium normal-case">celebrations</span>
              </h1>
              <p data-hero-sub className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-base text-[#f6ecd9]/80 leading-relaxed font-light">
                Select any of our seven signature banquet specializations below to explore venues,
                capacities, curated highlights, and send a direct inquiry for your occasion.
              </p>

              <div data-hero-cta className="mt-6 sm:mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#banquet-options"
                  data-magnetic
                  className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-[#f6ecd9] hover:bg-white text-[#3b2a26] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore {BANQUET_SPECIALIZATIONS.length} options</span>
                  <span className="w-8 h-8 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
                <a
                  href={getWhatsAppBookingUrl(
                    'Hello Country Holidays Hotels & Resorts, I would like to plan a banquet event.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.2em] font-semibold text-[#f6ecd9] border-b border-[#f6ecd9]/40 pb-0.5 hover:border-[#f08a4b] hover:text-[#f08a4b] transition-colors"
                >
                  WhatsApp advisor
                </a>
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <div
            className="hidden lg:flex absolute right-8 bottom-8 z-10 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#f6ecd9]/70"
            aria-hidden="true"
          >
            <span className="[writing-mode:vertical-rl]">Scroll</span>
            <span className="relative w-px h-14 bg-[#f6ecd9]/25 overflow-hidden">
              <span className="absolute inset-x-0 top-0 h-6 bg-[#f08a4b] animate-banLine" />
            </span>
          </div>
        </section>
      </div>

      {/* 2. OCCASION BENTO */}
      <section
        id="banquet-options"
        aria-label="Banquet specializations"
        className="relative px-2.5 sm:px-4 py-10 sm:py-20 scroll-mt-24"
      >
        <Flora
          type="marigold"
          className="absolute top-2 -left-6 sm:-left-8 w-20 sm:w-28 -rotate-[14deg] opacity-80 z-0"
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="px-2 sm:px-6 text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <p className="text-2xl sm:text-3xl text-[#d97736]" style={script}>
                Choose an occasion
              </p>
              <h2 className="font-cormorant font-semibold uppercase text-4xl sm:text-6xl leading-[0.98]">
                Our {BANQUET_SPECIALIZATIONS.length} banquet
                <span className="block italic font-medium normal-case">specializations</span>
              </h2>
              <div className="mt-6 flex items-center justify-center gap-4 text-[#d97736]" aria-hidden="true">
                <span data-underline className="w-14 sm:w-24 h-px bg-[#3b2a26]/25" />
                <Sparkles className="w-4 h-4" />
                <span data-underline className="w-14 sm:w-24 h-px bg-[#3b2a26]/25" />
              </div>
              <p className="mt-6 text-sm text-[#6b574d] font-light leading-relaxed">
                Open any specialization for its dedicated page with venue details, highlights, and a
                direct booking inquiry.
              </p>
            </div>
          </ScrollReveal>

          <div className="px-0 sm:px-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[280px] lg:grid-flow-dense gap-4 sm:gap-5">
            {BANQUET_SPECIALIZATIONS.map((spec, idx) => (
              <motion.div
                key={spec.id}
                className={`${BENTO[idx] || ''} h-full`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (idx % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <OccasionCard spec={spec} idx={idx} featured={idx === 0} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FRAMED CTA BAND */}
      <section aria-label="Banquet concierge CTA" className="px-2.5 sm:px-4 pb-12 sm:pb-20">
        <ScrollReveal direction="up">
          <div className="relative max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] text-[#f6ecd9] p-2.5 sm:p-4 overflow-hidden">
            <Flora
              type="leaf"
              className="absolute -bottom-8 -left-8 w-24 sm:w-36 lg:w-44 -rotate-[16deg] opacity-100 z-0"
            />
            <div className="relative z-10 rounded-[16px] sm:rounded-[24px] border border-[#f6ecd9]/20 px-6 sm:px-14 py-14 sm:py-20 text-center">
              <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                Bespoke banquet planning
              </p>
              <h2 className="mt-2 font-cormorant font-semibold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.98]">
                Have a custom event
                <span className="block italic font-medium normal-case">in mind?</span>
              </h2>

              <div className="mt-7 flex items-center justify-center gap-4 text-[#f08a4b]" aria-hidden="true">
                <span data-underline className="w-16 sm:w-28 h-px bg-[#f6ecd9]/25" />
                <Sparkles className="w-4 h-4" />
                <span data-underline className="w-16 sm:w-28 h-px bg-[#f6ecd9]/25" />
              </div>

              <p className="mt-6 max-w-xl mx-auto text-sm sm:text-base text-[#f6ecd9]/75 font-light leading-relaxed">
                Our dedicated banquet directors help you combine multiple venues, custom menus, and
                guest stays seamlessly.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
                <Link
                  to="/contact"
                  data-magnetic
                  className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-[#f6ecd9] text-[#3b2a26] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Contact concierge</span>
                  <span className="w-8 h-8 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
                <a
                  href={getWhatsAppBookingUrl(
                    'Hello Country Holidays Hotels & Resorts, I have a custom banquet event in mind.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.2em] font-semibold border-b border-[#f6ecd9]/60 pb-0.5 hover:opacity-60 transition-opacity"
                >
                  WhatsApp advisor
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <style>{`
        @keyframes banZoom { from { transform: scale(1); } to { transform: scale(1.08); } }
        @keyframes banFadeUp { from { opacity: 0; translate: 0 22px; } to { opacity: 1; translate: 0 0; } }
        @keyframes banLine { 0% { transform: translateY(-100%); } 100% { transform: translateY(260%); } }
        .animate-banZoom { animation: banZoom 18s ease-out forwards; }
        .animate-banFadeUp { animation: banFadeUp .9s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .animate-banFadeUpDelayed { animation: banFadeUp .9s cubic-bezier(0.22, 1, 0.36, 1) .3s both; }
        .animate-banLine { animation: banLine 2.2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .animate-banZoom, .animate-banFadeUp, .animate-banFadeUpDelayed, .animate-banLine { animation: none !important; }
        }
      `}</style>
    </div>
  );
}