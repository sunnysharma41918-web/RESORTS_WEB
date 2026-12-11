import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Star,
  MapPin,
  ShieldCheck,
  Camera,
  Users,
  CheckCircle2,
  Send,
  LayoutGrid,
  MoveHorizontal,
} from 'lucide-react';
import ScrollReveal from '../../components/common/ScrollReveal';
import Flora from '../../components/common/Flora';
import { galleryService } from '../../services/galleryService';
import { getWhatsAppBookingUrl } from '../../data/contact';
import { useGsapPage, useHeroIntro } from '../../hooks/useGsapAnimations';

const script = { fontFamily: "'Caveat', cursive" };

const CARD_COLORS = ['bg-[#b9e36a]', 'bg-[#f08a4b]', 'bg-[#f6c945]', 'bg-[#8fd3ec]'];
const CARD_TILTS = ['rotate-[-1.5deg]', 'rotate-[1.2deg]', 'rotate-[-0.8deg]', 'rotate-[1.5deg]'];

const DEFAULT_GALLERY_ITEMS = [
  {
    id: 'gal-1',
    url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=85',
    guestName: 'Aarav & Meera Kapoor',
    location: 'Udaipur Heritage Palace',
    rating: 5,
    date: 'Recent Stay',
    quote: 'Every sunrise over the courtyard felt like a private royal painting. Unmatched hospitality.',
  },
  {
    id: 'gal-2',
    url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85',
    guestName: 'Rohan Malhotra Family',
    location: 'Solang Valley Retreat',
    rating: 5,
    date: 'Winter Escape',
    quote: 'Waking up to snow-dusted pines and warm masala chai on our cedar terrace was unforgettable.',
  },
  {
    id: 'gal-3',
    url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=85',
    guestName: 'Ananya & Vikram Nair',
    location: 'Goa Coastal Sanctuary',
    rating: 5,
    date: 'Anniversary Trip',
    quote: 'Private poolside dinners under the palms made our fifth anniversary truly magical.',
  },
  {
    id: 'gal-4',
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85',
    guestName: 'Devika Sharma',
    location: 'Coorg Coffee Estates',
    rating: 5,
    date: 'Family Retreat',
    quote: 'Slow mornings, misty estate walks, and the warmest concierge team we have ever met.',
  },
];

export default function Gallery() {
  const [items, setItems] = useState(DEFAULT_GALLERY_ITEMS);
  const [viewMode, setViewMode] = useState('scroller');
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadData, setUploadData] = useState({
    name: '',
    phone: '',
    location: '',
    note: '',
  });

  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useHeroIntro(heroRef, true);
  useGsapPage(pageRef);

  const checkScrollBounds = () => {
    if (scrollerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollerRef.current;
      setCanScrollLeft(scrollLeft > 20);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 20);
    }
  };

  const handleScrollBy = (direction) => {
    if (scrollerRef.current) {
      const amount = direction === 'left' ? -380 : 380;
      scrollerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    async function loadGallery() {
      try {
        const data = await galleryService.getGalleryItems();
        if (data && data.length > 0) {
          const normalized = data.map((item, idx) => ({
            ...item,
            id: item.id || `gal-${idx}`,
            url:
              item.url ||
              item.image ||
              'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1600&q=90',
            location: item.location || item.specs || 'Sanctuary Destination',
            rating: item.rating || 5,
            guestName: item.guestName || 'Verified Guest',
            quote: item.quote || 'An extraordinary stay with unforgettable hospitality!',
            date: item.date || 'Recent Stay',
          }));
          setItems(normalized);
        }
      } catch (err) {
        console.error('Failed to load gallery items:', err);
      }
    }
    loadGallery();
  }, []);

  useEffect(() => {
    if (viewMode === 'scroller') {
      const t = setTimeout(checkScrollBounds, 50);
      return () => clearTimeout(t);
    }
  }, [items, viewMode]);

  const featuredItems = useMemo(() => items.slice(0, 4), [items]);

  useEffect(() => {
    if (featuredItems.length === 0) return;
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % featuredItems.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [featuredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, items.length]);

  const activeLightboxItem = lightboxIndex !== null ? items[lightboxIndex] : null;
  const activeFeatured = featuredItems[featuredIndex] || featuredItems[0];

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    setUploadSuccess(true);
    setTimeout(() => {
      setIsUploadModalOpen(false);
      setUploadSuccess(false);
      setUploadData({ name: '', phone: '', location: '', note: '' });
    }, 2500);
  };

  return (
    <div ref={pageRef} className="w-full bg-[#f6ecd9] text-[#3b2a26] overflow-hidden font-sans selection:bg-[#d97736] selection:text-white">
      {/* 1. VIDEO HERO (matches Home & Banquet hero height + floating navbar) */}
      <div className="relative bg-[#f6ecd9] px-[10px] sm:px-4 pt-3 sm:pt-4 pb-6 sm:pb-10 select-none">
        <section
          ref={heroRef}
          aria-label="Guest memories hero"
          className="relative min-h-[540px] sm:min-h-[calc(100dvh-32px)] lg:h-[calc(100dvh-32px)] lg:max-h-[840px] rounded-[22px] md:rounded-[32px] overflow-hidden bg-[#241916] text-[#f6ecd9] pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-8 flex items-center"
        >
          {/* Background video (/videos/gall.mp4) with poster fallback */}
          <video
            data-parallax="6"
            src="/videos/gall.mp4"
            poster={DEFAULT_GALLERY_ITEMS[0].url}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Country Holidays guest memories background video"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#241916]/80 via-[#241916]/45 to-[#241916]/85 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#241916]/75 via-[#241916]/30 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <Flora
            type="poppy"
            className="absolute -top-8 -right-8 sm:-top-10 sm:-right-10 w-24 sm:w-36 lg:w-44 rotate-[18deg] opacity-100"
          />
          <div className="relative z-10 max-w-7xl w-full mx-auto px-2 sm:px-4">
            <div className="max-w-3xl">
              <p data-hero-sub className="text-2xl sm:text-3xl text-[#f08a4b] mb-2" style={script}>
                Authentic guest vacation chronicles
              </p>
              <h1 data-hero-title className="font-cormorant font-semibold uppercase text-[2.7rem] sm:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-[0.01em] text-[#f6ecd9]">
                Our happy
                <span className="block italic font-medium normal-case text-[#f6ecd9]/95">
                  customer memories
                </span>
              </h1>
              <p data-hero-sub className="mt-6 max-w-xl text-sm sm:text-base text-[#f6ecd9]/80 leading-relaxed font-light">
                Joyful family smiles, sacred anniversary milestones, and unforgettable vacation stories
                captured by our cherished patrons.
              </p>

              <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#memories"
                  data-magnetic
                  className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-[#f6ecd9] hover:bg-white text-[#3b2a26] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Browse memories</span>
                  <span className="w-8 h-8 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(true)}
                  className="text-xs uppercase tracking-[0.2em] font-semibold text-[#f6ecd9] border-b border-[#f6ecd9]/40 pb-0.5 hover:border-[#f08a4b] hover:text-[#f08a4b] transition-colors cursor-pointer"
                >
                  Share your story
                </button>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#3b2a26]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#b9e36a] px-3.5 py-1.5">
                  <Users className="w-3.5 h-3.5" /> 10,000+ delighted families
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f08a4b] px-3.5 py-1.5">
                  <Star className="w-3.5 h-3.5 fill-current" /> 4.9 / 5.0 patron rating
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f6c945] px-3.5 py-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% verified reviews
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. MEMORIES */}
      <section id="memories" aria-label="Guest memories" className="px-2.5 sm:px-4 pb-12 sm:pb-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal direction="up">
            <div className="px-2 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-2xl sm:text-3xl text-[#d97736]" style={script}>
                  Moments across our sanctuaries
                </p>
                <h2 className="font-cormorant font-semibold uppercase text-4xl sm:text-5xl leading-[0.98]">
                  Guest <span className="italic font-medium normal-case">chronicles</span>
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('scroller')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${viewMode === 'scroller'
                      ? 'bg-[#3b2a26] text-[#f6ecd9] border-[#3b2a26]'
                      : 'border-[#3b2a26]/30 text-[#3b2a26] hover:border-[#3b2a26]'
                    }`}
                >
                  <MoveHorizontal className="w-3.5 h-3.5" />
                  Slider
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${viewMode === 'grid'
                      ? 'bg-[#3b2a26] text-[#f6ecd9] border-[#3b2a26]'
                      : 'border-[#3b2a26]/30 text-[#3b2a26] hover:border-[#3b2a26]'
                    }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Grid
                </button>

                {viewMode === 'scroller' && (
                  <div className="hidden sm:flex items-center gap-1.5 ml-2">
                    <button
                      type="button"
                      onClick={() => handleScrollBy('left')}
                      disabled={!canScrollLeft}
                      aria-label="Scroll left"
                      className="w-10 h-10 rounded-full border border-[#3b2a26]/40 flex items-center justify-center hover:bg-[#3b2a26] hover:text-[#f6ecd9] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleScrollBy('right')}
                      disabled={!canScrollRight}
                      aria-label="Scroll right"
                      className="w-10 h-10 rounded-full border border-[#3b2a26]/40 flex items-center justify-center hover:bg-[#3b2a26] hover:text-[#f6ecd9] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-8 mx-2 sm:mx-6 h-px bg-[#3b2a26]/25" />
          </ScrollReveal>

          <div className="mt-6 rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] text-[#f6ecd9] py-8 sm:py-12">
            <div className="px-5 sm:px-10 lg:px-14 flex items-center justify-between gap-4 mb-6">
              <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                Making memories special
              </p>
              <span className="font-cormorant text-lg text-[#f6ecd9]/60">
                {items.length} {items.length === 1 ? 'memory' : 'memories'}
              </span>
            </div>

            {items.length === 0 ? (
              <div className="px-6 py-16 text-center space-y-3">
                <Camera className="w-9 h-9 mx-auto text-[#f6ecd9]/60" />
                <p className="font-cormorant font-semibold text-3xl">No memories yet</p>
                <p className="text-sm text-[#f6ecd9]/70 font-light">
                  Guest stories will appear here shortly.
                </p>
              </div>
            ) : viewMode === 'scroller' ? (
              <div
                ref={scrollerRef}
                onScroll={checkScrollBounds}
                className="flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory px-5 sm:px-10 lg:px-14 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {items.map((item, idx) => (
                  <article
                    key={item.id}
                    onClick={() => setLightboxIndex(idx)}
                    className={`group cursor-pointer snap-start shrink-0 w-[280px] sm:w-[330px] ${CARD_COLORS[idx % CARD_COLORS.length]
                      } ${CARD_TILTS[idx % CARD_TILTS.length]} hover:rotate-0 text-[#3b2a26] p-3 pb-5 rounded-[22px] shadow-[0_18px_36px_rgba(0,0,0,0.3)] transition-all duration-300`}
                  >
                    <div className="relative aspect-[4/3] rounded-[16px] overflow-hidden bg-[#241916]">
                      <img
                        src={item.url}
                        alt={item.guestName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#fbf5e8]/90 text-[#3b2a26] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="mt-3 px-1">
                      <p className="text-2xl leading-none truncate" style={script}>
                        {item.guestName}
                      </p>
                      <p className="mt-1.5 text-xs text-[#3b2a26]/80 line-clamp-2 leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#3b2a26]/70">
                        <span className="inline-flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {item.location}
                        </span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="px-5 sm:px-10 lg:px-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item, idx) => (
                  <article
                    key={item.id}
                    onClick={() => setLightboxIndex(idx)}
                    className={`group cursor-pointer ${CARD_COLORS[idx % CARD_COLORS.length]
                      } text-[#3b2a26] p-3 pb-5 rounded-[22px] shadow-[0_16px_32px_rgba(0,0,0,0.25)] hover:-translate-y-1 transition-all duration-300`}
                  >
                    <div className="relative aspect-[4/3] rounded-[16px] overflow-hidden bg-[#241916]">
                      <img
                        src={item.url}
                        alt={item.guestName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                    <div className="mt-3 px-1">
                      <p className="text-2xl leading-none truncate" style={script}>
                        {item.guestName}
                      </p>
                      <p className="mt-1.5 text-xs text-[#3b2a26]/80 line-clamp-2 leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#3b2a26]/70">
                        <span className="inline-flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {item.location}
                        </span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. SHARE CTA */}
      <section aria-label="Share your story" className="px-2.5 sm:px-4 pb-12 sm:pb-20">
        <ScrollReveal direction="up">
          <div className="relative max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] bg-[#f08a4b] text-[#3b2a26] px-6 sm:px-14 py-12 sm:py-16 overflow-hidden">
            <Flora
              type="sunflower"
              className="hidden sm:block absolute -top-10 -right-10 w-36 lg:w-44 rotate-[8deg] opacity-100"
            />
            <Flora
              type="leaf"
              className="absolute -bottom-8 -left-8 w-24 sm:w-32 lg:w-40 -rotate-[20deg] opacity-100"
            />
            <div className="relative z-10 max-w-2xl">
              <p className="text-2xl sm:text-3xl" style={script}>
                Your story belongs here
              </p>
              <h2 className="font-cormorant font-semibold uppercase text-3xl sm:text-5xl leading-[1.02] mt-1">
                Had a memorable stay?
                <span className="block italic font-medium normal-case">share your moment</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base font-light leading-relaxed max-w-lg">
                Our guest relations team will review your note and feature it in our customer
                chronicles.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(true)}
                  className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Share your story</span>
                  <span className="w-8 h-8 rounded-full bg-[#f6ecd9] text-[#3b2a26] flex items-center justify-center">
                    <Send className="w-4 h-4" />
                  </span>
                </button>
                <a
                  href={getWhatsAppBookingUrl('Hello Country Holidays, I would like to share my stay memory!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.18em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-70 transition-opacity"
                >
                  Send via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. SUBMISSION MODAL */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#241916]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setIsUploadModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Share your story"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[26px] bg-[#fbf5e8] text-[#3b2a26] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#3b2a26]/40 hover:bg-[#3b2a26] hover:text-[#f6ecd9] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {uploadSuccess ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#3b2a26] mx-auto" />
                  <h3 className="font-cormorant font-semibold text-3xl">Thank You!</h3>
                  <p className="text-sm text-[#6b574d]">
                    Your vacation memory has been shared with our guest relations desk.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleUploadSubmit} className="space-y-5">
                  <div>
                    <p className="text-2xl text-[#d97736]" style={script}>
                      Guest chronicles
                    </p>
                    <h3 className="font-cormorant font-semibold text-3xl uppercase">
                      Share your story
                    </h3>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] font-semibold text-[#3b2a26]/65 mb-1">
                      Your name *
                    </label>
                    <input
                      type="text"
                      required
                      value={uploadData.name}
                      onChange={(e) => setUploadData({ ...uploadData, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full bg-transparent border-b border-[#3b2a26]/25 focus:border-[#d97736] py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] font-semibold text-[#3b2a26]/65 mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={uploadData.phone}
                      onChange={(e) => setUploadData({ ...uploadData, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-transparent border-b border-[#3b2a26]/25 focus:border-[#d97736] py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] font-semibold text-[#3b2a26]/65 mb-1">
                      Resort or destination
                    </label>
                    <input
                      type="text"
                      value={uploadData.location}
                      onChange={(e) => setUploadData({ ...uploadData, location: e.target.value })}
                      placeholder="e.g. Udaipur, Goa, Solang Valley"
                      className="w-full bg-transparent border-b border-[#3b2a26]/25 focus:border-[#d97736] py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] font-semibold text-[#3b2a26]/65 mb-1">
                      Your memory *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={uploadData.note}
                      onChange={(e) => setUploadData({ ...uploadData, note: e.target.value })}
                      placeholder="Tell us about your favorite moment..."
                      className="w-full bg-transparent border-b border-[#3b2a26]/25 focus:border-[#d97736] py-2 text-sm focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full inline-flex items-center justify-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer"
                  >
                    <span>Submit memory</span>
                    <span className="w-8 h-8 rounded-full bg-[#f6ecd9] text-[#3b2a26] flex items-center justify-center">
                      <Send className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. LIGHTBOX */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#241916]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-[26px] bg-[#fbf5e8] text-[#3b2a26] p-4 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden bg-[#241916]">
                <img
                  src={activeLightboxItem.url}
                  alt={activeLightboxItem.guestName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-3xl text-[#d97736]" style={script}>
                    {activeLightboxItem.guestName}
                  </p>
                  <p className="text-sm text-[#6b574d] mt-1">
                    &ldquo;{activeLightboxItem.quote}&rdquo;
                  </p>
                  <p className="mt-2 text-[11px] uppercase tracking-wider font-semibold text-[#3b2a26]/65 inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#d97736]" />
                    {activeLightboxItem.location}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev - 1 + items.length) % items.length)
                    }
                    aria-label="Previous memory"
                    className="w-10 h-10 rounded-full border border-[#3b2a26]/40 hover:bg-[#3b2a26] hover:text-[#f6ecd9] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % items.length)}
                    aria-label="Next memory"
                    className="w-10 h-10 rounded-full border border-[#3b2a26]/40 hover:bg-[#3b2a26] hover:text-[#f6ecd9] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
