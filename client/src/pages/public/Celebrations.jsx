import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import {
  Sparkles,
  Crown,
  Heart,
  MapPin,
  Users,
  Check,
  ArrowUpRight,
  MessageSquare,
  Building2,
  ShieldCheck,
  Music,
  Utensils,
  PartyPopper,
  Send,
  Loader2,
} from 'lucide-react';
import ScrollReveal from '../../components/common/ScrollReveal';
import Flora from '../../components/common/Flora';
import { inquiryService } from '../../services/inquiryService';
import { getWhatsAppBookingUrl } from '../../data/contact';

/*
  FONTS (add once globally):
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  Tailwind: fontFamily: { cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'] }

  PAGE LAYOUT (Havanza editorial style)
  1. Split hero          (big serif title + CTAs on the left, fanned polaroid stack on the right)
  2. Occasion explorer   (espresso band: big serif list on the left, detail card on the right)
  3. Pillars             (four tilted colored cards)
  4. Inquiry             (espresso band: message on the left, cream underline-style form on the right)
*/

const script = { fontFamily: "'Caveat', cursive" };

const CARD_COLORS = ['bg-[#b9e36a]', 'bg-[#f08a4b]', 'bg-[#f6c945]', 'bg-[#8fd3ec]'];
const CARD_TILTS = ['lg:-rotate-1', 'lg:rotate-1', 'lg:-rotate-[0.5deg]', 'lg:rotate-[1.5deg]'];

// THE EXACT 7 SPECIALIZATIONS FROM COUNTRY HOLIDAYS
const SPECIALIZATIONS = [
  {
    id: 'destination-wedding',
    title: 'Destination Wedding',
    tagline: 'Palaces & Oceanfront Mandaps',
    capacity: '200 – 2,500 Guests',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
    icon: Crown,
    highlights: ['Palace Courtyards & Beachfronts', 'Elephant / Vintage Car Baraat', 'Awadhi & Regional Feasts', 'Bridal Sanctum Suites'],
    locations: 'Rajasthan • Goa • Chennai',
  },
  {
    id: 'regional-wedding',
    title: 'Regional Wedding',
    tagline: 'Vedic Rites & Cultural Traditions',
    capacity: '150 – 1,800 Guests',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
    icon: Heart,
    highlights: ['Traditional Vedic Mandaps', 'Live Shehnai & Nadaswaram', 'Pure Satvik & Jain Kitchens', 'Custom Floral Garlands'],
    locations: 'Jaipur • Varanasi • South India',
  },
  {
    id: 'engagement',
    title: 'Engagement & Roka',
    tagline: 'Sagai, Roka & Ring Ceremonies',
    capacity: '50 – 400 Guests',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    icon: Sparkles,
    highlights: ['Floral Ring Trays & Backdrops', 'Live Sangeet DJ & Dhol Rhythms', 'Artisanal Street Chaat Counters', 'Sundowner Sunset Views'],
    locations: 'Delhi NCR • Mumbai • Goa',
  },
  {
    id: 'anniversary',
    title: 'Anniversary Celebrations',
    tagline: 'Silver, Golden & Diamond Jubilees',
    capacity: '30 – 350 Guests',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
    icon: Heart,
    highlights: ['Vow Renewal Ceremonies', 'Candlelit Gazebo Dinners', 'Live Sitar & Ghazal Recitals', '5-Course Heritage Tasting'],
    locations: 'Udaipur • Solang • Kerala',
  },
  {
    id: 'birthday-party',
    title: 'Birthday Soirée',
    tagline: 'Shahi Janamotsav & Milestone Galas',
    capacity: '30 – 500 Guests',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
    icon: PartyPopper,
    highlights: ['Thematic Decor & Sculpted Cakes', 'Live Tandoor & Chaat Stations', 'High-Energy DJ & Entertainment', 'Custom Family Return Gifts'],
    locations: 'Chennai • Bengaluru • Delhi NCR',
  },
  {
    id: 'corporate-meetings',
    title: 'Corporate Meetings & Events',
    tagline: 'Executive Summits & Conclaves',
    capacity: '40 – 1,200 Delegates',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85',
    icon: Building2,
    highlights: ['4K Seamless Video Walls & AV', 'Executive High-Tea & Breakfasts', 'Networking Gala Dinners', 'VIP Concierge Coordination'],
    locations: 'Mumbai • Delhi NCR • Bengaluru',
  },
  {
    id: 'pool-parties-concerts',
    title: 'Pool Parties & Concerts',
    tagline: 'Sangeet Nights, Melas & Shows',
    capacity: '200 – 3,000 Attendees',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
    icon: Music,
    highlights: ['Line-Array Concert Sound Rig', 'Live Sufi & Bollywood Bands', 'Poolside VIP Cabana Service', 'Desi Mela Bazaars & Grills'],
    locations: 'Goa Beach • Jaipur Grounds',
  },
];

// KEY VALUE PILLARS
const PILLARS = [
  { icon: Crown, title: '50+ Royal Venues', desc: 'Palaces, oceanfront lawns & grand ballrooms across India.' },
  { icon: Utensils, title: 'Master Chef Banquets', desc: 'Bespoke regional cuisines with separate pure Veg/Jain kitchens.' },
  { icon: Sparkles, title: '100% Tailored Décor', desc: 'Custom floral mandaps, lighting rigs & thematic styling.' },
  { icon: ShieldCheck, title: 'Dedicated Concierge', desc: '24/7 personal event director for seamless execution.' },
];

const pad = (v) => String(v).padStart(2, '0');

const fieldClass =
  'w-full bg-transparent border-b border-[#3b2a26]/35 focus:border-[#d97736] py-2.5 text-sm text-[#3b2a26] outline-none transition-colors placeholder:text-[#3b2a26]/40';
const labelClass = 'block text-[10px] uppercase tracking-[0.2em] font-semibold text-[#3b2a26]/70';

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

export default function Celebrations() {
  const location = useLocation();
  const [selectedSpec, setSelectedSpec] = useState(SPECIALIZATIONS[0]);
  const selectedIdx = SPECIALIZATIONS.findIndex((s) => s.id === selectedSpec.id);

  // Inquiry form
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    phone: '',
    city: '',
    celebrationType: 'Destination Wedding',
    destination: 'Rajasthan (Jaipur & Udaipur)',
    guestCount: '250 Guests',
    budget: 'Flexible',
    eventDate: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState(null);
  const [submissionError, setSubmissionError] = useState('');

  useEffect(() => {
    if (location.hash === '#inquiry') {
      setTimeout(() => {
        const el = document.getElementById('inquiry');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [location]);

  const handleSelectForInquiry = (spec) => {
    setSelectedSpec(spec);
    setFormData((prev) => ({
      ...prev,
      celebrationType: spec.title,
      message: `[DIRECT INQUIRY]: Interested in ${spec.title} (${spec.tagline}).`,
    }));
    const el = document.getElementById('inquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitInquiry = async (e) => {
    e.preventDefault();
    if (!formData.guestName || !formData.phone) return;

    setIsSubmitting(true);
    setSubmissionError('');
    try {
      const payload = {
        guestName: formData.guestName,
        email: formData.email || 'N/A',
        phone: formData.phone,
        property: `${formData.celebrationType} — ${formData.destination}`,
        budget: formData.budget,
        city: formData.city,
        guestCount: formData.guestCount,
        eventDate: formData.eventDate,
        message: `[OCCASION: ${formData.celebrationType}] | [GUESTS: ${formData.guestCount}] | [BUDGET: ${formData.budget}] | [HOST CITY: ${formData.city || 'N/A'}] | [DATE: ${formData.eventDate || 'Flexible'}] | [DETAILS: ${formData.message || 'Bespoke Banquet Inquiry'}]`,
      };

      const result = await inquiryService.createInquiry(payload);
      setSubmittedInquiry({ ...result, ...payload });
    } catch (err) {
      console.error('Failed to submit banquet inquiry', err);
      setSubmissionError('We could not send your inquiry. Please try again or contact our concierge directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const heroCards = [
    { spec: SPECIALIZATIONS[0], color: 'bg-[#f6c945]', pos: 'left-0 top-0 w-[58%] rotate-[-6deg] z-10', delay: '0s' },
    { spec: SPECIALIZATIONS[3], color: 'bg-[#b9e36a]', pos: 'right-0 top-[14%] w-[52%] rotate-[5deg] z-20', delay: '.15s' },
    { spec: SPECIALIZATIONS[6], color: 'bg-[#f08a4b]', pos: 'left-[18%] bottom-0 w-[56%] rotate-[-2deg] z-30', delay: '.3s' },
  ];

  return (
    <div className="w-full bg-[#f6ecd9] text-[#3b2a26] overflow-hidden font-sans selection:bg-[#d97736] selection:text-white">
      {/* 1. SPLIT HERO (dark rounded panel matching Home & About hero navbar) */}
      <div className="relative bg-[#f6ecd9] px-[10px] sm:px-4 pt-3 sm:pt-4 pb-6 sm:pb-10 select-none">
        <section
          aria-label="Celebrations hero"
          className="relative min-h-[540px] lg:h-[calc(100dvh-32px)] lg:max-h-[840px] rounded-[22px] md:rounded-[32px] overflow-hidden bg-[#3b2a26] text-[#f6ecd9] pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-8 flex items-center"
        >
          <Flora
            type="lotus"
            className="absolute -top-8 -right-8 sm:-top-10 sm:-right-10 w-24 sm:w-36 lg:w-44 rotate-[14deg] opacity-100"
          />
          <div className="relative z-10 max-w-7xl mx-auto px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7 animate-celFadeUp">
              <p className="text-2xl sm:text-3xl text-[#f08a4b] mb-2" style={script}>
                Premium banquet services
              </p>
              <h1 className="font-cormorant font-semibold uppercase text-[2.7rem] sm:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-[0.01em] text-[#f6ecd9]">
                Our
                <span className="block italic font-medium normal-case text-[#f6ecd9]/95">specializations</span>
              </h1>
              <p className="mt-6 max-w-xl text-sm sm:text-base text-[#f6ecd9]/80 leading-relaxed font-light">
                Get special arrangements for your special events. At Country Holidays, we have expert
                event planners and advisors who will make your day memorable.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#inquiry"
                  className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-[#f6ecd9] hover:bg-white text-[#3b2a26] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Plan your event</span>
                  <span className="w-8 h-8 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
                <a
                  href={getWhatsAppBookingUrl('Hello Country Holidays Hotels & Resorts, I would like to talk to an event advisor.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.2em] font-semibold text-[#f6ecd9] border-b border-[#f6ecd9]/40 pb-0.5 hover:border-[#f08a4b] hover:text-[#f08a4b] transition-colors"
                >
                  WhatsApp advisor
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#3b2a26]">
                <span className="rounded-full bg-[#b9e36a] px-3.5 py-1.5">7 specializations</span>
                <span className="rounded-full bg-[#f08a4b] px-3.5 py-1.5">50+ royal venues</span>
                <span className="rounded-full bg-[#f6c945] px-3.5 py-1.5">24/7 dedicated concierge</span>
              </div>
            </div>

            {/* Fanned polaroids */}
            <div className="lg:col-span-5 relative h-[380px] sm:h-[480px] max-w-[460px] w-full mx-auto">
              <Sunflower className="absolute -top-6 right-2 w-20 h-20 sm:w-24 sm:h-24 z-40 animate-[spin_40s_linear_infinite]" />
              {heroCards.map(({ spec, color, pos, delay }) => (
                <figure
                  key={spec.id}
                  style={{ animationDelay: delay }}
                  className={`absolute ${pos} ${color} text-[#3b2a26] p-2 pb-9 rounded-[20px] shadow-[0_18px_36px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] animate-celFadeUp`}
                >
                  <img
                    src={spec.image}
                    alt={spec.title}
                    className="w-full aspect-[4/5] object-cover rounded-[14px]"
                    loading="eager"
                    decoding="async"
                  />
                  <figcaption className="absolute bottom-1.5 left-4 text-xl sm:text-2xl" style={script}>
                    {spec.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 2. OCCASION EXPLORER */}
      <section aria-label="Occasions" className="px-2.5 sm:px-4 pb-12 sm:pb-20">
        <ScrollReveal direction="up">
          <div className="max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] text-[#f6ecd9] px-5 sm:px-10 lg:px-14 py-10 sm:py-14">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                  Pick your occasion
                </p>
                <h2 className="font-cormorant font-semibold text-3xl sm:text-5xl leading-[1.02] mt-1">
                  Seven ways to <span className="italic font-medium">celebrate</span>
                </h2>
              </div>
              <span className="hidden sm:block font-cormorant text-xl text-[#f6ecd9]/60">
                {pad(selectedIdx + 1)} / {pad(SPECIALIZATIONS.length)}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Big serif list */}
              <ul className="lg:col-span-5 border-t border-[#f6ecd9]/20">
                {SPECIALIZATIONS.map((spec, idx) => {
                  const active = spec.id === selectedSpec.id;
                  return (
                    <li key={spec.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedSpec(spec)}
                        onFocus={() => setSelectedSpec(spec)}
                        aria-pressed={active}
                        className="group w-full flex items-center gap-4 py-3.5 sm:py-4 border-b border-[#f6ecd9]/20 text-left cursor-pointer"
                      >
                        <span className="font-cormorant text-base text-[#f6ecd9]/45 w-6 shrink-0">
                          {pad(idx + 1)}
                        </span>
                        <span
                          className={`font-cormorant text-2xl sm:text-[2.1rem] leading-none transition-all duration-300 ${active
                            ? 'italic text-[#f6ecd9] translate-x-2'
                            : 'text-[#f6ecd9]/55 group-hover:text-[#f6ecd9] group-hover:translate-x-1'
                            }`}
                        >
                          {spec.title}
                        </span>
                        <Sunflower
                          className={`ml-auto w-7 h-7 shrink-0 transition-all duration-500 ${active ? 'opacity-100 rotate-45 scale-100' : 'opacity-0 scale-50'
                            }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Detail card */}
              <div className="lg:col-span-7 relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedSpec.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative"
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-[1.5deg] rounded-[26px] ${CARD_COLORS[selectedIdx % CARD_COLORS.length]
                        }`}
                    />
                    <div className="relative rounded-[26px] bg-[#f6ecd9] text-[#3b2a26] p-2.5 sm:p-3">
                      <div className="relative aspect-[16/9] rounded-[20px] overflow-hidden bg-[#241916]">
                        <img
                          src={selectedSpec.image}
                          alt={selectedSpec.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#241916]/60 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider bg-[#fbf5e8]/95 rounded-full px-3 py-1.5 font-semibold">
                            <Users className="w-3.5 h-3.5" />
                            {selectedSpec.capacity}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider bg-[#3b2a26]/85 text-[#f6ecd9] rounded-full px-3 py-1.5 font-semibold">
                            <MapPin className="w-3.5 h-3.5" />
                            {selectedSpec.locations}
                          </span>
                        </div>
                      </div>

                      <div className="px-3 sm:px-4 pt-5 pb-3 sm:pb-4">
                        <p className="text-xl sm:text-2xl text-[#d97736] leading-none" style={script}>
                          {selectedSpec.tagline}
                        </p>
                        <h3 className="font-cormorant font-semibold text-3xl sm:text-4xl leading-[1.02] mt-1">
                          {selectedSpec.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#6b574d] font-light leading-relaxed">
                          Curated by master advisors with turnkey arrangements for mandap decor,
                          signature buffets, audio-visuals and VIP guest hosting.
                        </p>

                        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-6 text-[13px]">
                          {selectedSpec.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-center gap-2.5 py-2.5 border-b border-[#3b2a26]/20"
                            >
                              <Check className="w-4 h-4 text-[#d97736] shrink-0 stroke-[2.5]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
                          <button
                            type="button"
                            onClick={() => handleSelectForInquiry(selectedSpec)}
                            className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                          >
                            <span>Inquire now</span>
                            <span className="w-8 h-8 rounded-full bg-[#f6ecd9] text-[#3b2a26] flex items-center justify-center">
                              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </button>
                          <a
                            href={getWhatsAppBookingUrl(
                              `Hello Country Holidays Hotels & Resorts, I would like to inquire about ${selectedSpec.title} arrangements.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-60 transition-opacity"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            WhatsApp advisor
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. PILLARS */}
      <section aria-label="Why choose us" className="px-2.5 sm:px-4 pb-12 sm:pb-20">
        <div className="max-w-7xl mx-auto px-2 sm:px-6">
          <ScrollReveal direction="up">
            <p className="text-2xl sm:text-3xl text-[#d97736] mb-1" style={script}>
              Rich &amp; cozy hospitality
            </p>
            <h2 className="font-cormorant font-semibold text-4xl sm:text-6xl leading-[0.98] uppercase tracking-[0.01em]">
              Everything taken
              <span className="block italic font-medium normal-case">care of</span>
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PILLARS.map((p, idx) => {
              const Icon = p.icon;
              return (
                <ScrollReveal key={p.title} direction="up" delay={idx * 80}>
                  <div
                    className={`${CARD_COLORS[idx % CARD_COLORS.length]} ${CARD_TILTS[idx % CARD_TILTS.length]
                      } h-full rounded-[22px] p-5 sm:p-6 min-h-[200px] flex flex-col justify-between shadow-[0_12px_28px_rgba(59,42,38,0.15)] transition-transform duration-500 hover:rotate-0 hover:-translate-y-1.5`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="w-11 h-11 rounded-full bg-white/60 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-cormorant font-semibold text-4xl leading-none opacity-30">
                        {pad(idx + 1)}
                      </span>
                    </div>
                    <div className="mt-8">
                      <h3 className="font-cormorant font-semibold text-2xl leading-tight">{p.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed opacity-80">{p.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INQUIRY */}
      <section id="inquiry" aria-label="Banquet inquiry" className="px-2.5 sm:px-4 pb-12 sm:pb-20 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="relative max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] text-[#f6ecd9] px-5 sm:px-10 lg:px-14 py-10 sm:py-14 overflow-hidden">
            <Flora
              type="leaf"
              className="absolute -bottom-10 -left-10 w-24 sm:w-36 lg:w-44 -rotate-[16deg] opacity-100"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Message */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                  Quick banquet inquiry
                </p>
                <h2 className="font-cormorant font-semibold uppercase text-4xl sm:text-5xl leading-[1] mt-1">
                  Plan your
                  <span className="block italic font-medium normal-case">special event</span>
                </h2>
                <p className="mt-5 text-sm text-[#f6ecd9]/75 font-light leading-relaxed max-w-sm">
                  Our dedicated event advisors will provide customized banquet and venue options.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f6ecd9]/12 border border-[#f6ecd9]/25 px-4 py-2 text-[11px] uppercase tracking-wider font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#f6c945]" />
                  <span>{formData.celebrationType}</span>
                </div>

                <div className="mt-6">
                  <a
                    href={getWhatsAppBookingUrl('Hello Country Holidays Hotels & Resorts, I would like to talk to an event advisor.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#f6ecd9]/60 pb-0.5 hover:opacity-60 transition-opacity"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Prefer chatting? WhatsApp advisor
                  </a>
                </div>
              </div>

              {/* Form / success */}
              <div className="lg:col-span-7">
                {submittedInquiry ? (
                  <div className="rounded-[26px] bg-[#f6ecd9] text-[#3b2a26] p-8 sm:p-12 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-[#b9e36a] flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-2xl text-[#d97736]" style={script}>
                        Inquiry received
                      </p>
                      <h3 className="font-cormorant font-semibold text-3xl sm:text-4xl leading-tight">
                        Thank you, {submittedInquiry.guestName}!
                      </h3>
                      <p className="mt-3 text-sm text-[#6b574d] font-light leading-relaxed">
                        Your event brief for <strong className="font-semibold text-[#3b2a26]">{submittedInquiry.property}</strong>{' '}
                        has been sent to our banquet director. We will contact you at{' '}
                        <strong className="font-semibold text-[#3b2a26]">{submittedInquiry.phone}</strong>.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
                      <a
                        href={getWhatsAppBookingUrl(
                          `Hello Country Holidays Hotels & Resorts, I have submitted an inquiry for ${submittedInquiry.property} (Host: ${submittedInquiry.guestName}, Phone: ${submittedInquiry.phone}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] font-semibold tracking-[0.18em] uppercase transition-all hover:-translate-y-0.5"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Open WhatsApp desk</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedInquiry(null)}
                        className="text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-60 transition-opacity cursor-pointer"
                      >
                        Submit another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmitInquiry}
                    className="rounded-[26px] bg-[#f6ecd9] text-[#3b2a26] p-6 sm:p-10 space-y-6"
                  >
                    {submissionError && (
                      <p role="alert" className="text-sm text-red-700">
                        {submissionError}
                      </p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                      <div>
                        <label className={labelClass} htmlFor="guestName">Your name *</label>
                        <input
                          id="guestName"
                          type="text"
                          name="guestName"
                          required
                          value={formData.guestName}
                          onChange={handleInputChange}
                          placeholder="Enter full name"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="phone">Phone / WhatsApp *</label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98991 08543"
                          className={fieldClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="celebrationType">Specialization *</label>
                        <select
                          id="celebrationType"
                          name="celebrationType"
                          value={formData.celebrationType}
                          onChange={handleInputChange}
                          className={`${fieldClass} cursor-pointer`}
                        >
                          {SPECIALIZATIONS.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="destination">Preferred location</label>
                        <select
                          id="destination"
                          name="destination"
                          value={formData.destination}
                          onChange={handleInputChange}
                          className={`${fieldClass} cursor-pointer`}
                        >
                          <option value="Rajasthan (Jaipur & Udaipur)">Rajasthan (Jaipur &amp; Udaipur)</option>
                          <option value="Goa (Beachfront Mandaps & Lawns)">Goa (Beachfront Mandaps &amp; Lawns)</option>
                          <option value="Tamil Nadu (Chennai Coast)">Tamil Nadu (Chennai Coast)</option>
                          <option value="Kerala (Backwaters)">Kerala (Backwaters)</option>
                          <option value="Delhi NCR Hub">Delhi NCR Hub</option>
                          <option value="Maharashtra (Mumbai & Lonavala)">Maharashtra (Mumbai &amp; Lonavala)</option>
                          <option value="Himachal Pradesh (Shimla & Solang)">Himachal Pradesh (Shimla &amp; Solang)</option>
                          <option value="Other Pan-India Location">Other Pan-India Location</option>
                        </select>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="guestCount">Estimated guests</label>
                        <input
                          id="guestCount"
                          type="text"
                          name="guestCount"
                          value={formData.guestCount}
                          onChange={handleInputChange}
                          placeholder="e.g. 150 – 300 Guests"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="eventDate">Event date (tentative)</label>
                        <input
                          id="eventDate"
                          type="date"
                          name="eventDate"
                          value={formData.eventDate}
                          onChange={handleInputChange}
                          className={`${fieldClass} cursor-pointer`}
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 pl-8 pr-2.5 py-2.5 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:hover:translate-y-0"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit banquet inquiry</span>
                            <span className="w-9 h-9 rounded-full bg-[#f6ecd9] text-[#3b2a26] flex items-center justify-center">
                              <Send className="w-4 h-4" />
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <style>{`
        @keyframes celFadeUp { from { opacity: 0; translate: 0 22px; } to { opacity: 1; translate: 0 0; } }
        .animate-celFadeUp { animation: celFadeUp .9s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .animate-celFadeUp { animation: none !important; }
        }
      `}</style>
    </div>
  );
}