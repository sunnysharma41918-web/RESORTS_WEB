import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowUpRight,
  Check,
  MapPin,
  Calendar,
  ShieldCheck,
  Crown,
  Building2,
  Compass,
  X,
  MessageCircle,
  Utensils,
} from 'lucide-react';
import ScrollReveal from '../../components/common/ScrollReveal';
import Flora from '../../components/common/Flora';
import { offerService } from '../../services/offerService';
import { storage } from '../../services/storage';
import { getWhatsAppBookingUrl } from '../../data/contact';
import { useGsapPage, useHeroIntro } from '../../hooks/useGsapAnimations';

/*
  FONTS (add once globally):
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  Tailwind: fontFamily: { cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'] }

  PAGE LAYOUT (Havanza editorial style)
  1. Rounded photo hero    (script label, serif headline, info card with colored stat pills)
  2. Packages              (header, filter pills, espresso band with tilted colored cards)
  3. Why choose us         (numbered columns with thin top lines)
  4. Dossier modal         (cream card, animated)
  5. Custom package CTA    (espresso band with slow-spinning sunflower)
*/

const script = { fontFamily: "'Caveat', cursive" };

const PROPERTY_TYPES = [
  { label: 'All experiences', value: 'All', icon: Sparkles },
  { label: 'Luxury resorts', value: 'Resort', icon: Crown },
  { label: 'Premier hotels', value: 'Hotel', icon: Building2 },
];

const REGION_FILTERS = [
  {
    label: 'All destinations',
    value: 'All',
    note: 'Goa, Kerala, Chennai, Coorg, Bengaluru, Rajasthan, Manali, Delhi NCR, Varanasi and Rishikesh.',
  },
  { label: 'South India', value: 'South India', note: 'Goa, Kerala, Chennai, Coorg, Bengaluru.' },
  {
    label: 'North India',
    value: 'North India',
    note: 'Rajasthan, Manali, Delhi NCR, Varanasi, Rishikesh.',
  },
];

const ROYAL_PRIVILEGES = [
  {
    icon: Crown,
    title: '50+ Royal Venues',
    desc: 'Palaces, oceanfront lawns & grand ballrooms across premier South & North destinations.',
  },
  {
    icon: Utensils,
    title: 'Master Chef Banquets',
    desc: 'Bespoke regional royal spreads, Satvik kitchens & live artisanal counters.',
  },
  {
    icon: Sparkles,
    title: 'Tailored Event Décor',
    desc: 'Custom royal mandaps, mood lighting rigs & personalized floral styling.',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Royal Concierge',
    desc: 'Dedicated personal hospitality director ensuring flawless execution.',
  },
];

const CARD_COLORS = ['bg-[#b9e36a]', 'bg-[#f08a4b]', 'bg-[#f6c945]', 'bg-[#8fd3ec]'];
const CARD_TILTS = ['lg:-rotate-1', 'lg:rotate-1', 'lg:-rotate-[0.5deg]', 'lg:rotate-[1.5deg]'];

const HIDDEN_TITLES = [
  'Corporate Leadership Conclave Privilege',
  'Royal Destination Wedding Package',
];

function Sunflower({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse
          key={i}
          cx="50"
          cy="20"
          rx="7"
          ry="17"
          fill="#f6b92b"
          transform={`rotate(${i * (360 / 14)} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="15" fill="#5a3a22" />
      <circle cx="50" cy="50" r="9" fill="#3b2a26" />
    </svg>
  );
}

export default function Offers() {
  const [offers, setOffers] = useState(() => {
    try {
      const stored = storage.getOffers() || [];
      return stored.filter((o) => !HIDDEN_TITLES.includes(o.title));
    } catch {
      return [];
    }
  });
  const [selectedType, setSelectedType] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedModalPkg, setSelectedModalPkg] = useState(null);

  useEffect(() => {
    async function loadOffers() {
      try {
        const data = await offerService.getOffers();
        if (data && data.length > 0) {
          setOffers(data.filter((o) => !HIDDEN_TITLES.includes(o.title)));
        }
      } catch (err) {
        console.error('Failed to load offers:', err);
      }
    }
    loadOffers();
  }, []);

  // Close the dossier with Escape
  useEffect(() => {
    if (!selectedModalPkg) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedModalPkg(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedModalPkg]);

  // Filtered offers by property type and South / North region
  const filteredOffers = useMemo(() => {
    return offers
      .filter((o) => !HIDDEN_TITLES.includes(o.title))
      .filter((item) => {
        const matchType =
          selectedType === 'All' ||
          (item.propertyType || '').toLowerCase() === selectedType.toLowerCase() ||
          (item.category || '').toLowerCase().includes(selectedType.toLowerCase());

        const matchRegion =
          selectedRegion === 'All' ||
          (item.region || '').toLowerCase().includes(selectedRegion.toLowerCase()) ||
          (item.location || '').toLowerCase().includes(selectedRegion.toLowerCase());

        return matchType && matchRegion;
      });
  }, [offers, selectedType, selectedRegion]);

  const regionNote = REGION_FILTERS.find((r) => r.value === selectedRegion)?.note;
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  useHeroIntro(heroRef, true);
  useGsapPage(pageRef, [filteredOffers.length]);

  return (
    <div ref={pageRef} className="w-full bg-[#f6ecd9] text-[#3b2a26] font-sans min-h-screen overflow-hidden">
      {/* 1. HERO */}
      <section
        ref={heroRef}
        aria-label="Packages hero"
        className="relative bg-[#f6ecd9] pt-3 sm:pt-4 px-[10px] sm:px-4 pb-3 select-none"
      >
        <div className="relative w-full h-[calc(100dvh-24px)] sm:h-[calc(100dvh-32px)] min-h-[540px] max-h-[840px] rounded-[22px] md:rounded-[32px] overflow-hidden flex flex-col justify-between bg-[#3b2a26]">
          <img
            data-parallax="6"
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=90"
            alt="Country Holidays curated royal selection"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
          />
          <div
            className="absolute inset-x-0 top-0 h-64 sm:h-80 bg-gradient-to-b from-[#2b1e1a]/90 via-[#2b1e1a]/55 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 md:pt-32 text-center">
            <p
              data-hero-sub
              className="text-2xl sm:text-3xl md:text-[2rem] text-[#f08a4b] mb-1 sm:mb-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
              style={script}
            >
              Resorts &amp; hotels, South &amp; North India
            </p>
            <h1 data-hero-title className="font-cormorant font-semibold uppercase tracking-[0.02em] text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[0.98] text-[#f6ecd9] drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
              Exclusive resort &amp; hotel packages
              <span className="block italic font-medium normal-case mt-1 text-[#f6ecd9]/95">
                south &amp; north destinations
              </span>
            </h1>
          </div>

          <div data-hero-cta className="relative z-10 px-3 sm:px-8 pb-4 sm:pb-8 flex justify-center">
            <div className="w-full max-w-3xl rounded-[22px] bg-[#f6ecd9]/92 backdrop-blur-md p-4 sm:p-6 text-center shadow-[0_18px_40px_rgba(59,42,38,0.25)]">
              <p className="text-sm text-[#6b574d] leading-relaxed font-light">
                Explore bespoke stays across iconic sanctuaries in Goa, Kerala, Chennai, Bengaluru,
                Coorg, Rajasthan palaces, Solang Valley, Delhi NCR, Varanasi ghats and Rishikesh.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#b9e36a] px-3.5 py-1.5">
                  <Crown className="w-3.5 h-3.5" /> 50+ palaces &amp; sanctuaries
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f08a4b] px-3.5 py-1.5">
                  <Compass className="w-3.5 h-3.5" /> South &amp; north circuits
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f6c945] px-3.5 py-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> 24/7 dedicated concierge
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PACKAGES */}
      <section aria-label="Packages" className="px-2.5 sm:px-4 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="px-2 sm:px-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="text-2xl sm:text-3xl text-[#d97736] mb-1" style={script}>
                  Curated royal selection
                </p>
                <h2 className="font-cormorant font-semibold text-4xl sm:text-6xl leading-[0.98] uppercase tracking-[0.01em]">
                  Select resort &amp;
                  <span className="block italic font-medium normal-case">hotel packages</span>
                </h2>
              </div>
              <p className="text-2xl sm:text-3xl text-[#3b2a26]/70" style={script}>
                Showing {filteredOffers.length} {filteredOffers.length === 1 ? 'package' : 'packages'}
              </p>
            </div>
            <div data-underline className="mt-8 mx-2 sm:mx-6 h-px bg-[#3b2a26]/25" />
          </ScrollReveal>

          {/* Filters */}
          <ScrollReveal direction="up" delay={80}>
            <div className="mt-6 px-2 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
              <div>
                <p className="text-xl text-[#d97736] mb-2" style={script}>
                  Property type
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {PROPERTY_TYPES.map((pt) => {
                    const active = pt.value === selectedType;
                    const Icon = pt.icon;
                    return (
                      <button
                        key={pt.value}
                        type="button"
                        onClick={() => setSelectedType(pt.value)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] border transition-all duration-300 cursor-pointer ${active
                          ? 'bg-[#3b2a26] text-[#f6ecd9] border-[#3b2a26] -translate-y-0.5'
                          : 'border-[#3b2a26]/35 hover:border-[#3b2a26]'
                          }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{pt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xl text-[#d97736] mb-2" style={script}>
                  Tourist destination
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {REGION_FILTERS.map((rf) => {
                    const active = rf.value === selectedRegion;
                    return (
                      <button
                        key={rf.value}
                        type="button"
                        onClick={() => setSelectedRegion(rf.value)}
                        aria-pressed={active}
                        className={`px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] border transition-all duration-300 cursor-pointer ${active
                          ? 'bg-[#3b2a26] text-[#f6ecd9] border-[#3b2a26] -translate-y-0.5'
                          : 'border-[#3b2a26]/35 hover:border-[#3b2a26]'
                          }`}
                      >
                        {rf.label}
                      </button>
                    );
                  })}
                </div>
                <p
                  key={selectedRegion}
                  className="of-fade mt-2.5 text-[13px] text-[#6b574d] font-light leading-snug"
                >
                  {regionNote}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Espresso band with cards */}
          <div className="relative overflow-hidden mt-8 rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] p-4 sm:p-8 lg:p-10">
            <Flora
              type="daisy"
              className="absolute -top-10 -right-10 sm:-top-14 sm:-right-14 w-24 sm:w-36 lg:w-44 rotate-[16deg] opacity-100"
            />
            {filteredOffers.length === 0 ? (
              <div className="relative z-10 py-14 text-center text-[#f6ecd9] space-y-4">
                <Crown className="w-9 h-9 mx-auto opacity-60" />
                <p className="font-cormorant font-semibold text-3xl">No packages found</p>
                <p className="text-sm text-[#f6ecd9]/70 font-light">
                  Try switching destination regions or viewing all experiences.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedType('All');
                    setSelectedRegion('All');
                  }}
                  className="mt-2 px-6 py-3 rounded-full bg-[#f6ecd9] text-[#3b2a26] text-[11px] font-semibold uppercase tracking-[0.18em] hover:-translate-y-0.5 transition-transform cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                {filteredOffers.map((pkg, idx) => (
                  <ScrollReveal key={pkg.id} direction="up" delay={idx * 50}>
                    <article
                      data-card-lift
                      className={`${CARD_COLORS[idx % CARD_COLORS.length]} ${CARD_TILTS[idx % CARD_TILTS.length]
                        } text-[#3b2a26] h-full rounded-[22px] p-2.5 flex flex-col shadow-[0_16px_34px_rgba(0,0,0,0.3)] transition-transform duration-500 hover:rotate-0`}
                    >
                      {/* Photo */}
                      <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#241916] group">
                        <img
                          src={pkg.image}
                          alt={pkg.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1">
                          <span className="text-[10px] uppercase tracking-wider bg-[#fbf5e8]/90 rounded-full px-2.5 py-1 font-semibold">
                            {pkg.propertyType === 'Resort' ? 'Resort' : 'Hotel'}
                          </span>
                          {pkg.region && (
                            <span className="text-[10px] uppercase tracking-wider bg-[#3b2a26]/80 text-[#f6ecd9] rounded-full px-2.5 py-1 font-semibold">
                              {pkg.region.includes('South') ? 'South' : 'North'}
                            </span>
                          )}
                        </div>
                        {pkg.discount && (
                          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-[#fbf5e8]/95 px-3 py-1 text-[10px] font-semibold">
                            <Sparkles className="w-3 h-3 text-[#d97736] shrink-0" />
                            <span className="truncate">{pkg.discount}</span>
                          </div>
                        )}
                      </div>

                      {/* Body */}
                      <div className="px-2 pt-3.5 pb-1.5 flex-1 flex flex-col">
                        <h3 className="font-cormorant font-semibold text-2xl leading-[1.05] line-clamp-2">
                          {pkg.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed line-clamp-2 opacity-80">
                          {pkg.description}
                        </p>

                        {pkg.inclusions && pkg.inclusions.length > 0 && (
                          <ul className="mt-3 text-[11px]">
                            {pkg.inclusions.slice(0, 2).map((inc, i) => (
                              <li
                                key={i}
                                className="flex items-center gap-1.5 py-1.5 border-b border-[#3b2a26]/20 first:border-t"
                              >
                                <Check className="w-3 h-3 shrink-0 stroke-[2.5]" />
                                <span className="truncate">{inc}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-auto pt-3 flex items-center justify-between text-[11px]">
                          <span className="flex items-center gap-1 truncate max-w-[70%]">
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span className="truncate">{pkg.location || 'India'}</span>
                          </span>
                          <span className="text-xl leading-none" style={script}>
                            2026
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <a
                            href={getWhatsAppBookingUrl(
                              `Hello Country Holidays Concierge, I would like to inquire about the package: "${pkg.title}"`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#3b2a26] text-[#f6ecd9] text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-[#241916]"
                          >
                            <span>Reserve</span>
                            <span className="w-7 h-7 rounded-full bg-[#f6ecd9] text-[#3b2a26] flex items-center justify-center">
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedModalPkg(pkg)}
                            className="text-[11px] uppercase tracking-[0.16em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-60 transition-opacity cursor-pointer"
                          >
                            Dossier
                          </button>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section aria-label="Why choose our packages" className="px-2.5 sm:px-4 pb-12 sm:pb-20">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="px-2 sm:px-6">
              <p className="text-2xl sm:text-3xl text-[#d97736] mb-1" style={script}>
                The royal hospitality advantage
              </p>
              <h2 className="font-cormorant font-semibold text-4xl sm:text-6xl leading-[0.98] uppercase tracking-[0.01em]">
                Why choose our
                <span className="block italic font-medium normal-case">curated packages</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10 px-2 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {ROYAL_PRIVILEGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} direction="up" delay={idx * 80}>
                  <div className="group border-t border-[#3b2a26]/30 pt-5 h-full">
                    <div className="flex items-start justify-between">
                      <span className="font-cormorant font-semibold text-6xl leading-none text-[#3b2a26]/20 group-hover:text-[#d97736] transition-colors duration-500">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="w-11 h-11 rounded-full border border-[#3b2a26]/40 flex items-center justify-center group-hover:bg-[#3b2a26] group-hover:text-[#f6ecd9] transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>
                    <h3 className="font-cormorant font-semibold text-2xl mt-5">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#6b574d] font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DOSSIER MODAL */}
      <AnimatePresence>
        {selectedModalPkg && (
          <div
            className="fixed inset-0 z-50 bg-[#241916]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedModalPkg(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedModalPkg.title}
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#f6ecd9] text-[#3b2a26] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 space-y-6 shadow-2xl relative rounded-[26px] sm:rounded-[32px] my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] uppercase tracking-wider bg-[#3b2a26] text-[#f6ecd9] rounded-full px-3 py-1 font-semibold">
                      {selectedModalPkg.badge || 'Royal dossier'}
                    </span>
                    {selectedModalPkg.propertyType && (
                      <span className="text-[10px] uppercase tracking-wider bg-[#b9e36a] rounded-full px-3 py-1 font-semibold">
                        {selectedModalPkg.propertyType === 'Resort' ? 'Resort package' : 'Hotel package'}
                      </span>
                    )}
                    {selectedModalPkg.region && (
                      <span className="text-[10px] uppercase tracking-wider bg-[#f6c945] rounded-full px-3 py-1 font-semibold">
                        {selectedModalPkg.region.includes('South') ? 'South India' : 'North India'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-cormorant font-semibold text-3xl sm:text-4xl leading-[1.02]">
                    {selectedModalPkg.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedModalPkg(null)}
                  aria-label="Close"
                  className="w-10 h-10 rounded-full border border-[#3b2a26]/40 hover:bg-[#3b2a26] hover:text-[#f6ecd9] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Photo */}
              <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-[#241916]">
                <img
                  src={selectedModalPkg.image}
                  alt={selectedModalPkg.title}
                  className="w-full h-full object-cover"
                />
                {selectedModalPkg.discount && (
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-full bg-[#fbf5e8]/95 px-4 py-1.5 text-xs font-semibold">
                    <Sparkles className="w-4 h-4 text-[#d97736] shrink-0" />
                    <span className="truncate">{selectedModalPkg.discount}</span>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="space-y-5">
                <div>
                  <p className="text-xl text-[#d97736]" style={script}>
                    Package overview
                  </p>
                  <p className="mt-1 text-sm text-[#6b574d] font-light leading-relaxed">
                    {selectedModalPkg.description}
                  </p>
                </div>

                {selectedModalPkg.inclusions && selectedModalPkg.inclusions.length > 0 && (
                  <div>
                    <p className="text-xl text-[#d97736]" style={script}>
                      Complete inclusions
                    </p>
                    <ul className="mt-1 text-sm">
                      {selectedModalPkg.inclusions.map((inc, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 py-2.5 border-b border-[#3b2a26]/20 first:border-t"
                        >
                          <Check className="w-4 h-4 text-[#d97736] shrink-0 mt-0.5 stroke-[2.5]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-2xl bg-[#3b2a26] text-[#f6ecd9] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#f08a4b]" />
                    <span>Location: {selectedModalPkg.location || 'All properties'}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#f08a4b]" />
                    <span>Validity: {selectedModalPkg.validTill || 'Year-round'}</span>
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={getWhatsAppBookingUrl(
                    `Hello Country Holidays, I would like to book the royal package: "${selectedModalPkg.title}"`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Reserve on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="w-full text-center px-6 py-3.5 rounded-full border border-[#3b2a26]/40 hover:bg-[#3b2a26] hover:text-[#f6ecd9] text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors"
                >
                  Submit direct inquiry
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. CUSTOM PACKAGE CTA */}
      <section aria-label="Custom packages" className="px-2.5 sm:px-4 pb-12 sm:pb-20">
        <ScrollReveal direction="up">
          <div className="relative max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] text-[#f6ecd9] px-6 sm:px-14 py-14 sm:py-20 overflow-hidden text-center">
            <Flora
              type="daisy"
              className="hidden sm:block absolute -top-10 -right-10 w-36 lg:w-44 rotate-[10deg] opacity-100"
            />
            <Flora
              type="leaf"
              className="absolute -bottom-8 -left-8 w-24 sm:w-32 lg:w-40 -rotate-[18deg] opacity-100"
            />

            <div className="relative z-10 max-w-3xl mx-auto">
              <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                Custom packages &amp; group bookings
              </p>
              <h2 className="mt-2 font-cormorant font-semibold uppercase text-3xl sm:text-5xl leading-[1.02]">
                Need a bespoke royal celebration
                <span className="block italic font-medium normal-case">or corporate package?</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#f6ecd9]/75 font-light leading-relaxed max-w-xl mx-auto">
                Contact our dedicated event director &amp; concierge team in Chennai, Noida, Mumbai
                or Delhi to design a tailor-made royal itinerary for your guests.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={getWhatsAppBookingUrl(
                    'Hello Country Holidays Concierge, I would like to consult with an event specialist regarding a custom group package.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#f6ecd9] text-[#3b2a26] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Chat with concierge</span>
                  <span className="w-8 h-8 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
                <Link
                  to="/contact"
                  className="text-xs uppercase tracking-[0.2em] font-semibold border-b border-[#f6ecd9]/60 pb-0.5 hover:opacity-60 transition-opacity"
                >
                  Send direct inquiry
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <style>{`
        @keyframes ofSlowZoom { from { transform: scale(1); } to { transform: scale(1.07); } }
        @keyframes ofFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .animate-ofSlowZoom { animation: ofSlowZoom 14s ease-out forwards; }
        .animate-ofFadeUp { animation: ofFadeUp .9s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .animate-ofFadeUpDelayed { opacity: 0; animation: ofFadeUp .9s cubic-bezier(0.22, 1, 0.36, 1) .2s forwards; }
        .of-fade { animation: ofFadeUp .5s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .animate-ofSlowZoom, .animate-ofFadeUp, .animate-ofFadeUpDelayed, .of-fade {
            animation: none !important; opacity: 1 !important; transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}