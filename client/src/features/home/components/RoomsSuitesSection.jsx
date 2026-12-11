import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageSquare, Plus } from 'lucide-react';
import ScrollReveal from '../../../components/common/ScrollReveal';
import Flora from '../../../components/common/Flora';
import { getWhatsAppBookingUrl } from '../../../data/contact';
import { accommodationService } from '../../../services/accommodationService';

/*
  FONTS (same as hero, add once globally):
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  Tailwind: fontFamily: { cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'] }

  LAYOUT (animated)
  1. Cream header row     (script label + big serif title + intro)
  2. Filter row           (pill tabs + live type description + prev / next arrows)
  3. Espresso band        (expanding image panels: hover / tap to open, autoplays)
     - desktop: panels expand sideways, others collapse to a vertical title
     - mobile:  panels expand downward like an accordion
*/

const ROYAL_ROOM_CATEGORIES = [
  { id: 'all', label: 'All Rooms' },
  { id: 'deluxe', label: 'Deluxe' },
  { id: 'executive', label: 'Executive' },
  { id: 'royal', label: 'Royal' },
];

const TYPE_NOTES = {
  all: 'Three room types, each with its own character. Pick one and send us an inquiry.',
  deluxe: 'Deluxe: well-appointed rooms with garden or courtyard views, ideal for couples and short getaways.',
  executive: 'Executive: roomier stays with a lounge corner, fast Wi-Fi and terrace or valley views.',
  royal: 'Royal: our grandest suites with private spaces, butler service and the most generous layouts.',
};

// Card colors cycle through the Havanza accent palette
const CARD_COLORS = ['bg-[#b9e36a]', 'bg-[#f08a4b]', 'bg-[#f6c945]', 'bg-[#8fd3ec]'];

const script = { fontFamily: "'Caveat', cursive" };

const DEFAULT_ROOMS_DATA = [
  {
    id: '1',
    category: 'royal',
    title: 'Maharaja Royal Palace Suite',
    subtitle: 'Palatial Courtyards & Private Plunge Pool',
    occupancy: '2 Adults, 1 Child',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Hand-Carved Jharokha', 'Jacuzzi Plunge', '24/7 Butler', 'Royal Breakfast'],
    link: '/hotels',
  },
  {
    id: '2',
    category: 'executive',
    title: 'Heritage Executive Pavilion',
    subtitle: 'Forest Valley & Horizon Terrace',
    occupancy: '2 Adults',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Panoramic Horizon', 'Plush King Bedding', 'Espresso Lounge', 'High-Speed Wi-Fi'],
    link: '/resorts',
  },
  {
    id: '3',
    category: 'deluxe',
    title: 'Grand Deluxe Courtyard Room',
    subtitle: 'Classic Marble Hearth & Garden View',
    occupancy: '2 Adults',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Marble Bathroom', 'Garden Verandah', 'In-Room Dining', 'Climate Control'],
    link: '/hotels',
  },
  {
    id: '4',
    category: 'royal',
    title: 'Himalayan Cloud Chalet Suite',
    subtitle: 'Panoramic Skyroof & Cedar Hearth',
    occupancy: '2 Adults, 2 Children',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Glass Skyroof', 'Private Cedar Hearth', 'Stargazing Balcony', 'Heated Floors'],
    link: '/resorts',
  },
  {
    id: '5',
    category: 'executive',
    title: 'Azure Oceanfront Sunset Villa',
    subtitle: 'Private Sandy Deck & Infinity Horizon',
    occupancy: '2 Adults',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Direct Beach Access', 'Infinity Pool', 'Seafood Grill', 'Sundeck Lounge'],
    link: '/resorts',
  },
  {
    id: '6',
    category: 'deluxe',
    title: 'Ayurvedic Sanctuary Forest Suite',
    subtitle: 'Surrounded by Ancient Flora & Waterfalls',
    occupancy: '2 Adults',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Herbal Spa Access', 'Zen Verandah', 'Organic Breakfast', 'Yoga Lawn'],
    link: '/hotels',
  },
];

export default function RoomsSuitesSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [rooms, setRooms] = useState(DEFAULT_ROOMS_DATA);
  const [activeId, setActiveId] = useState(DEFAULT_ROOMS_DATA[0].id);
  const [hovering, setHovering] = useState(false);
  const [autoplayOff, setAutoplayOff] = useState(false);

  useEffect(() => {
    async function fetchAccommodations() {
      try {
        const data = await accommodationService.getAllAccommodations();
        if (data && data.length > 0) {
          // Normalize CMS items into the room structure
          const mapped = data.map((item, idx) => ({
            id: item.id || String(idx + 1),
            category: item.category?.toLowerCase().includes('royal')
              ? 'royal'
              : item.category?.toLowerCase().includes('executive')
                ? 'executive'
                : item.category?.toLowerCase().includes('deluxe')
                  ? 'deluxe'
                  : idx % 3 === 0
                    ? 'royal'
                    : idx % 3 === 1
                      ? 'executive'
                      : 'deluxe',
            title: item.name,
            subtitle: item.category || 'Luxury Panoramic Living',
            occupancy: item.specs && item.specs[1] ? item.specs[1] : '2 Adults',
            image: item.image,
            highlights:
              Array.isArray(item.specs) && item.specs.length > 0
                ? item.specs
                : ['Private Jacuzzi', '24/7 Butler Service', 'Panoramic Balcony', 'Royal Breakfast'],
            link:
              item.propertyType === 'Hotel' || item.name?.toLowerCase().includes('hotel')
                ? '/hotels'
                : '/resorts',
          }));
          setRooms(mapped);
          setActiveId(mapped[0].id);
        }
      } catch (err) {
        console.error('Failed to load dynamic accommodations:', err);
      }
    }
    fetchAccommodations();
  }, []);

  const filteredRooms = useMemo(
    () => (activeCategory === 'all' ? rooms : rooms.filter((r) => r.category === activeCategory)),
    [rooms, activeCategory]
  );

  // If the open panel is not in the current filter, open the first one
  const currentId = filteredRooms.some((r) => r.id === activeId) ? activeId : filteredRooms[0]?.id;

  const step = (dir) => {
    if (!filteredRooms.length) return;
    const i = filteredRooms.findIndex((r) => r.id === currentId);
    const next = (i + dir + filteredRooms.length) % filteredRooms.length;
    setActiveId(filteredRooms[next].id);
    setAutoplayOff(true);
  };

  // Gentle autoplay until the person interacts (skipped for reduced motion)
  useEffect(() => {
    if (autoplayOff || hovering || filteredRooms.length < 2) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      setActiveId((prev) => {
        const i = filteredRooms.findIndex((r) => r.id === prev);
        return filteredRooms[(i + 1) % filteredRooms.length].id;
      });
    }, 5000);
    return () => clearInterval(t);
  }, [filteredRooms, autoplayOff, hovering]);

  return (
    <section
      aria-label="Rooms and suites"
      className="relative bg-[#f6ecd9] text-[#3b2a26] font-sans px-2.5 sm:px-4 py-10 sm:py-14 overflow-hidden"
    >
      <Flora
        type="leaf"
        className="hidden sm:block absolute -bottom-8 -left-8 w-28 lg:w-36 -rotate-[14deg] opacity-45"
      />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* 1. Header row */}
        <ScrollReveal direction="up">
          <div className="px-2 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <p className="text-2xl sm:text-3xl text-[#d97736] mb-1" style={script}>
                Rich &amp; cozy stays
              </p>
              <h2 className="font-cormorant font-semibold text-4xl sm:text-6xl lg:text-[4.5rem] leading-[0.98] uppercase tracking-[0.01em]">
                Your luxury,
                <span className="block italic font-medium normal-case">our responsibility</span>
              </h2>
            </div>
            <p className="lg:col-span-4 text-sm text-[#6b574d] leading-relaxed font-light lg:pb-2">
              Explore our room types, see what each one offers, and send an inquiry for the stay
              that suits you.
            </p>
          </div>
        </ScrollReveal>

        {/* 2. Filter row */}
        <ScrollReveal direction="up" delay={120}>
          <div className="mt-5 px-2 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-5 items-center">
            <div className="lg:col-span-5 flex flex-wrap items-center gap-2">
              {ROYAL_ROOM_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setAutoplayOff(true);
                  }}
                  aria-pressed={activeCategory === cat.id}
                  className={`px-5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] border transition-all duration-300 cursor-pointer ${activeCategory === cat.id
                    ? 'bg-[#3b2a26] text-[#f6ecd9] border-[#3b2a26] -translate-y-0.5'
                    : 'bg-transparent text-[#3b2a26] border-[#3b2a26]/35 hover:border-[#3b2a26]'
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <p
              key={activeCategory}
              className="rs-fade lg:col-span-5 text-[13px] text-[#6b574d] font-light leading-snug"
            >
              {TYPE_NOTES[activeCategory]}
            </p>

            <div className="lg:col-span-2 flex items-center gap-2 lg:justify-end">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous room"
                className="w-10 h-10 rounded-full border border-[#3b2a26]/40 flex items-center justify-center hover:bg-[#3b2a26] hover:text-[#f6ecd9] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next room"
                className="w-10 h-10 rounded-full border border-[#3b2a26]/40 flex items-center justify-center hover:bg-[#3b2a26] hover:text-[#f6ecd9] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* 3. Espresso band: expanding panels */}
        <ScrollReveal direction="up" delay={160}>
          <div
            className="relative overflow-hidden mt-4 rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] p-2.5 sm:p-4"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <Flora
              type="marigold"
              className="absolute -top-8 -right-8 sm:-top-12 sm:-right-12 w-24 sm:w-36 lg:w-44 rotate-[12deg] opacity-100"
            />
            {filteredRooms.length === 0 ? (
              <p className="relative z-10 px-4 py-12 text-sm text-[#f6ecd9]/70">No rooms in this category yet.</p>
            ) : (
              <div className="relative z-10 flex flex-col lg:flex-row gap-2.5 sm:gap-3 lg:h-[500px]">
                {filteredRooms.map((room, idx) => {
                  const isActive = room.id === currentId;
                  const color = CARD_COLORS[idx % CARD_COLORS.length];
                  return (
                    <article
                      key={room.id}
                      tabIndex={0}
                      aria-label={room.title}
                      onMouseEnter={() => setActiveId(room.id)}
                      onFocus={() => setActiveId(room.id)}
                      onClick={() => {
                        setActiveId(room.id);
                        setAutoplayOff(true);
                      }}
                      className={`relative overflow-hidden rounded-[20px] sm:rounded-[26px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#f08a4b] bg-[#241916] transition-[flex-grow,height] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-full ${isActive ? 'h-[420px] lg:flex-[4_1_0%]' : 'h-[88px] lg:flex-[1_1_0%]'
                        }`}
                    >
                      {/* Photo */}
                      <img
                        src={room.image}
                        alt=""
                        loading="lazy"
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-[900ms] ease-out ${isActive ? 'scale-100 brightness-100' : 'scale-110 brightness-[0.55]'
                          }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#241916]/70 via-transparent to-[#241916]/30" />

                      {/* Index badge */}
                      <span className="absolute top-3 left-3 sm:top-4 sm:left-4 w-9 h-9 rounded-full bg-[#fbf5e8]/90 text-[#3b2a26] flex items-center justify-center font-cormorant font-semibold text-lg">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      {/* Collapsed title: vertical on desktop, horizontal on mobile */}
                      <h3
                        className={`hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-6 max-h-[calc(100%-6rem)] overflow-hidden text-ellipsis whitespace-nowrap [writing-mode:vertical-rl] rotate-180 font-cormorant font-semibold text-2xl text-[#f6ecd9] transition-opacity duration-500 ${isActive ? 'opacity-0' : 'opacity-100 delay-300'
                          }`}
                      >
                        {room.title}
                      </h3>
                      <h3
                        className={`lg:hidden absolute left-16 right-14 top-1/2 -translate-y-1/2 truncate font-cormorant font-semibold text-xl text-[#f6ecd9] transition-opacity duration-500 ${isActive ? 'opacity-0' : 'opacity-100 delay-300'
                          }`}
                      >
                        {room.title}
                      </h3>
                      <span
                        className={`lg:hidden absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#f6ecd9]/50 text-[#f6ecd9] flex items-center justify-center transition-opacity duration-500 ${isActive ? 'opacity-0' : 'opacity-100'
                          }`}
                        aria-hidden="true"
                      >
                        <Plus className="w-4 h-4" />
                      </span>

                      {/* Expanded chips */}
                      <div
                        className={`absolute top-4 left-16 sm:left-[4.25rem] right-4 flex flex-wrap gap-1.5 transition-all duration-500 ${isActive
                          ? 'opacity-100 translate-y-0 delay-500'
                          : 'opacity-0 -translate-y-2 pointer-events-none'
                          }`}
                      >
                        <span className="text-[10px] uppercase tracking-wider bg-[#fbf5e8]/90 text-[#3b2a26] rounded-full px-2.5 py-1 font-semibold">
                          {room.category}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider bg-[#3b2a26]/80 text-[#f6ecd9] rounded-full px-2.5 py-1 font-semibold">
                          {room.occupancy}
                        </span>
                      </div>

                      {/* Expanded info card */}
                      <div
                        className={`absolute left-3 right-3 bottom-3 sm:left-4 sm:bottom-4 sm:right-auto sm:w-[min(400px,calc(100%-2rem))] ${color} text-[#3b2a26] rounded-[20px] p-4 sm:p-5 shadow-[0_16px_34px_rgba(0,0,0,0.3)] transition-all duration-700 ease-out ${isActive
                          ? 'opacity-100 translate-y-0 delay-500'
                          : 'opacity-0 translate-y-6 pointer-events-none'
                          }`}
                      >
                        <h3 className="font-cormorant font-semibold text-2xl sm:text-3xl leading-[1.05]">
                          {room.title}
                        </h3>
                        <p className="text-lg sm:text-xl leading-tight mt-1" style={script}>
                          {room.subtitle}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {room.highlights.slice(0, 3).map((hl) => (
                            <span
                              key={hl}
                              className="text-[10px] uppercase tracking-wider bg-white/55 rounded-full px-2.5 py-1 font-semibold"
                            >
                              {hl}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <a
                            href={getWhatsAppBookingUrl(`Inquiry about ${room.title}`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            tabIndex={isActive ? 0 : -1}
                            className="group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#3b2a26] text-[#f6ecd9] text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:bg-[#241916]"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Inquire</span>
                            <span className="w-7 h-7 rounded-full bg-[#f6ecd9] text-[#3b2a26] flex items-center justify-center">
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </a>
                          <Link
                            to={room.link}
                            onClick={(e) => e.stopPropagation()}
                            tabIndex={isActive ? 0 : -1}
                            className="text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-60 transition-opacity"
                          >
                            Details
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        @keyframes rsFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .rs-fade { animation: rsFade .5s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .rs-fade { animation: none !important; }
        }
      `}</style>
    </section>
  );
}