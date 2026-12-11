import React, { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { gsap } from 'gsap';
import { useGsapPage } from '../../../hooks/useGsapAnimations';

// Removed imports (not used in this design):
// ScrollReveal, RoyalOrnamentDivider, IndianJaaliBorder,
// RoyalBackgroundCurves, IndianArtBackground

/* Design tokens (Havanza palette) */
const CREAM = '#FBF1E1';
const ESPRESSO = '#43322D';
const ESPRESSO_DEEP = '#352722';
const ORANGE = '#FF9F5A';
const CARD_COLORS = ['#A8E86B', '#FF9F5A', '#FFD966', '#6CCBF5'];

const FONT_DISPLAY = "'Playfair Display', Georgia, serif";
const FONT_SCRIPT = "'Yellowtail', cursive";
const FONT_BODY = "'DM Sans', system-ui, sans-serif";

const ALL_REVIEWS = [
  {
    id: 'r-1',
    author: 'Malik Johnson',
    role: 'Founder, GrowthLoop',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
    quote: 'We were struggling to organize our annual leadership offsite smoothly. Country Holidays delivered an exceptional stay where our team could truly focus on what matters.',
    rating: 5,
  },
  {
    id: 'r-2',
    author: 'Marcus Lee',
    role: 'Product Manager, NovaTech',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&auto=format&fit=crop&q=80',
    quote: 'Before, we wasted time going back and forth with venues. Now we get clean, clear reservations on the first try. The resort ambiance and service were world-class.',
    rating: 5,
  },
  {
    id: 'r-3',
    author: 'Bruno Rivera',
    role: 'Brand Strategist, Studio Hive',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
    quote: 'It’s not just about looking good. It’s about showing up confidently. The villa architecture and scenic mountain views completely recharged our team.',
    rating: 5,
  },
  {
    id: 'r-4',
    author: 'Ananya Sharma',
    role: 'Design Director, Atelier One',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&auto=format&fit=crop&q=80',
    quote: 'Country Holidays made our anniversary retreat effortless. Clean aesthetics, warm attentive staff, and flawless dining from sunset to dawn.',
    rating: 5,
  },
  {
    id: 'r-5',
    author: 'Michael Kith',
    role: 'Indie App Dev',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=160&auto=format&fit=crop&q=80',
    quote: 'Country Holidays helped us look polished and organized for our team getaway. Clean rooms, high-speed WiFi, and quiet poolside cabanas.',
    rating: 5,
  },
  {
    id: 'r-6',
    author: 'Ayla Noor',
    role: 'Founder, Sunday Studio',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80',
    quote: 'The team made planning our wedding weekend feel effortless. The decor coordination was prompt, aesthetic, and surprisingly flexible.',
    rating: 5,
  },
  {
    id: 'r-7',
    author: 'Rui Hachi',
    role: 'Solo Traveler',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=160&auto=format&fit=crop&q=80',
    quote: 'As a solo traveler seeking peace, the private cedar suite in Manali was breathtaking. The views looked incredible right out of the box.',
    rating: 5,
  },
  {
    id: 'r-8',
    author: 'Sneha Iyer',
    role: 'Partner, Horizon Ventures',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80',
    quote: 'Stayed across four properties this year. The consistent quality, verified concierge bookings, and warm welcome make them our go-to choice.',
    rating: 5,
  },
  {
    id: 'r-9',
    author: 'Arjun Nair',
    role: 'VP Operations, Apex Media',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&auto=format&fit=crop&q=80',
    quote: 'Hosted our 120-person summit in Udaipur. The banquet management, sound setup, and hospitality coordination exceeded all expectations.',
    rating: 5,
  },
  {
    id: 'r-10',
    author: 'Rohan Mehta',
    role: 'Co-Founder, Pulse Analytics',
    avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=160&auto=format&fit=crop&q=80',
    quote: 'Booked a luxury beach resort in Goa for a family reunion. Smooth check-in, pristine pools, and personalized care from beginning to end.',
    rating: 5,
  },
];

const TILTS = [-2.5, 1.5, -1, 2.5, -1.5, 1];

/* Polaroid-style review: pastel paper, portrait on top, quote, signature */
function ReviewCard({ review, index }) {
  const bg = CARD_COLORS[index % CARD_COLORS.length];
  const tilt = TILTS[index % TILTS.length];

  return (
    <figure
      className="gr-card shrink-0 w-[270px] sm:w-[310px] p-3 pb-5 rounded-sm shadow-xl select-none"
      style={{ background: bg, color: ESPRESSO, '--tilt': `${tilt}deg` }}
    >
      <div className="flex items-center gap-3">
        <img
          src={review.avatar}
          alt={review.author}
          loading="lazy"
          className="w-14 h-14 rounded-full object-cover border-2"
          style={{ borderColor: CREAM }}
        />
        <figcaption className="min-w-0">
          <span
            className="block italic text-lg leading-tight truncate"
            style={{ fontFamily: FONT_DISPLAY }}
          >
            {review.author}
          </span>
          <span className="block text-xs opacity-75 truncate">{review.role}</span>
        </figcaption>
      </div>

      <div className="flex items-center gap-0.5 mt-4" aria-label={`${review.rating} out of 5 stars`}>
        {[...Array(review.rating || 5)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-current stroke-none" />
        ))}
      </div>

      <blockquote
        className="mt-2 text-[15px] leading-relaxed"
        style={{ fontFamily: FONT_DISPLAY, fontStyle: 'italic' }}
      >
        “{review.quote}”
      </blockquote>
    </figure>
  );
}

function MarqueeRow({ items, reverse = false, offset = 0 }) {
  const doubled = [...items, ...items];
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;

    const mm = gsap.matchMedia();
    let tween = null;
    let onEnter = null;
    let onLeave = null;

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (reverse) gsap.set(track, { xPercent: -50 });
        tween = gsap.to(track, {
          xPercent: reverse ? 0 : -50,
          duration: reverse ? 65 : 52,
          repeat: -1,
          ease: 'none',
        });

        onEnter = () => gsap.to(tween, { timeScale: 0.22, duration: 0.4, ease: 'power2.out' });
        onLeave = () => gsap.to(tween, { timeScale: 1, duration: 0.5, ease: 'power2.out' });
        container.addEventListener('mouseenter', onEnter);
        container.addEventListener('mouseleave', onLeave);
      });
    }, container);

    return () => {
      if (container && onEnter) container.removeEventListener('mouseenter', onEnter);
      if (container && onLeave) container.removeEventListener('mouseleave', onLeave);
      ctx.revert();
      mm.revert();
    };
  }, [reverse]);

  return (
    <div ref={containerRef} className="gr-pause relative overflow-hidden py-5">
      <div ref={trackRef} className="w-max flex gap-6 pl-6 will-change-transform">
        {doubled.map((rev, i) => (
          <ReviewCard key={`${rev.id}-${i}`} review={rev} index={(i % items.length) + offset} />
        ))}
      </div>
    </div>
  );
}

export default function GuestReviewsSection() {
  const sectionRef = useRef(null);
  useGsapPage(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 sm:py-24 overflow-hidden"
      style={{ background: ESPRESSO, color: CREAM, fontFamily: FONT_BODY }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,500;1,400;1,500&family=Yellowtail&display=swap');

        .gr-card { transform: rotate(var(--tilt)); transition: transform .3s ease; }
        .gr-card:hover { transform: rotate(0deg) translateY(-6px); }

        @media (prefers-reduced-motion: reduce) {
          .gr-pause { overflow-x: auto; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
        {/* Left-aligned split header */}
        <div data-reveal className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p
              className="text-2xl sm:text-3xl -mb-1"
              style={{ fontFamily: FONT_SCRIPT, color: ORANGE }}
            >
              Serenity &amp; Bliss
            </p>
            <h2
              className="italic text-4xl sm:text-5xl lg:text-6xl leading-[1.05]"
              style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
            >
              Making memories
              <br />
              special, together
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="text-sm sm:text-[15px] leading-relaxed opacity-80 max-w-md">
              Families, teams and solo travellers share what their stays with us
              felt like, from Himalayan chalets to beach resorts.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span
                data-count="5.0"
                className="italic text-4xl leading-none"
                style={{ fontFamily: FONT_DISPLAY, color: '#FFD966' }}
              >
                5.0
              </span>
              <div>
                <div className="flex gap-0.5" style={{ color: '#FFD966' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current stroke-none" />
                  ))}
                </div>
                <span className="text-xs opacity-75">
                  Average across {ALL_REVIEWS.length} guest reviews
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          data-underline
          className="mt-10 h-px w-full"
          style={{ background: `${CREAM}33` }}
        />
      </div>

      {/* Single row of tilted review cards */}
      <div className="relative mt-6">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 z-10"
          style={{ background: `linear-gradient(to right, ${ESPRESSO}, transparent)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 z-10"
          style={{ background: `linear-gradient(to left, ${ESPRESSO}, transparent)` }}
        />

        <MarqueeRow items={ALL_REVIEWS} />
      </div>

      {/* Deeper brown footer strip to close the section */}
      <div className="h-1 w-full mt-4" style={{ background: ESPRESSO_DEEP }} />
    </section>
  );
}