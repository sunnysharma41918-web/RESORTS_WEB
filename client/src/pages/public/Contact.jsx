import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Check,
  Loader2,
  Headset,
  ChevronDown,
  Lock,
} from 'lucide-react';
import ScrollReveal from '../../components/common/ScrollReveal';
import Flora from '../../components/common/Flora';
import { inquiryService } from '../../services/inquiryService';
import { CONTACT_INFO } from '../../data/contact';
import { useGsapPage, useHeroIntro } from '../../hooks/useGsapAnimations';

/*
  FONTS (add once globally):
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  Tailwind: fontFamily: { cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'] }

  PAGE LAYOUT (Havanza editorial style, v2)
  1. Photo hero + floating contact bar  (rounded photo frame, glass-style bar overlapping its bottom edge)
  2. Step-by-step inquiry               (dark panel with live step list + cream card wizard, 3 steps)
  3. How it works                       (three-step timeline)
  4. Arrival band                       (dark band: call CTA + tilted address card)
*/

const STEPS = [
  { title: 'About you', hint: 'Who should we get in touch with?' },
  { title: 'Your trip', hint: 'Where and when would you like to stay?' },
  { title: 'Final touches', hint: 'Anything special we should know?' },
];

const HOW_IT_WORKS = [
  { title: 'Share your plan', desc: 'Tell us where, when and with whom. It takes about a minute.' },
  { title: 'Hear from us fast', desc: 'Our concierge desk replies in under 2 hours, any day of the week.' },
  { title: 'Enjoy your itinerary', desc: 'We shape a bespoke stay around your preferences and celebrations.' },
];

const script = { fontFamily: "'Caveat', cursive" };

const DEFAULT_RESIDENCE = 'Goa — Beachfront Mandaps & Luxury Villas';

const DESTINATION_GROUPS = [
  {
    label: 'Signature royal hubs',
    options: [
      'Goa — Beachfront Mandaps & Luxury Villas',
      'Rajasthan — Jaipur & Udaipur Palaces',
      'Himachal Pradesh — Manali & Shimla Chalets',
      'Uttarakhand — Rishikesh & Mussoorie Sanctuaries',
      'Kerala — Munnar Hills & Alleppey Backwaters',
      'Karnataka — Coorg & Chikmagalur Estates',
      'Tamil Nadu — Ooty, Mahabalipuram & Chennai HQ',
      'Kashmir & Ladakh — Srinagar, Gulmarg & Leh',
    ],
  },
  {
    label: 'North India circuit',
    options: [
      'Manali, Himachal Pradesh (Solang & Rohtang Chalets)',
      'Shimla, Himachal Pradesh (Colonial Pine Ridge)',
      'Rishikesh, Uttarakhand (Ganges Wellness Sanctuary)',
      'Mussoorie, Uttarakhand (Queen of Hills)',
      'Nainital, Uttarakhand (Emerald Alpine Lakes)',
      'Jaipur, Rajasthan (Pink City Havelis & Forts)',
      'Udaipur, Rajasthan (Lake Pichola Palaces)',
      'Agra, Uttar Pradesh (Taj Mahal Imperial Estate)',
      'Vrindavan, Uttar Pradesh (Sacred River Retreat)',
      'Varanasi, Uttar Pradesh (Timeless Riverfront Ghats)',
      'Amritsar, Punjab (Golden Temple Heritage)',
      'Srinagar, Kashmir (Dal Lake Royal Houseboats)',
      'Gulmarg, Kashmir (Powder Snow Gondola Peaks)',
      'Leh & Pangong Tso, Ladakh (High Altitude Retreats)',
    ],
  },
  {
    label: 'South & coastal circuit',
    options: [
      'Goa (Calangute, Mandrem & South Coast Villas)',
      'Munnar, Kerala (Tea Estate Sanctuaries)',
      'Alleppey, Kerala (Luxury Backwater Houseboats)',
      'Wayanad, Kerala (Rainforest Tree Villas)',
      'Coorg, Karnataka (Coffee Plantation Stays)',
      'Chikmagalur & Hampi, Karnataka (Heritage & Hills)',
      'Ooty & Kodaikanal, Tamil Nadu (Nilgiri Mist Resorts)',
      'Mahabalipuram & Pondicherry (Oceanfront Villas)',
      'Chennai, Tamil Nadu (OMR Central HQ & Urban Estate)',
      'Rameswaram & Kanyakumari, Tamil Nadu (Coastal Sanctuary)',
    ],
  },
  {
    label: 'Bespoke multi-destination circuits',
    options: [
      'Golden Triangle Royal Circuit (Delhi • Agra • Jaipur)',
      'Himalayan Heights Circuit (Manali • Shimla • Rishikesh)',
      'Royal Rajasthan Circuit (Jaipur • Udaipur • Jodhpur)',
      'Kerala Serenity Circuit (Munnar • Alleppey • Kochi)',
      'Custom Multi-Destination Circuit',
    ],
  },
];

const PARTY_SIZES = ['1 Guest', '2 Guests', '3 – 4 Guests', '5 – 10 Guests', '10+ Guests', '50+ Guests'];

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  residence: DEFAULT_RESIDENCE,
  dates: '',
  guests: '2 Guests',
  message: '',
};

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

export default function Contact() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  useHeroIntro(heroRef, true);
  useGsapPage(pageRef);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const formRef = useRef(null);

  const setField = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }));

  const goNext = () => {
    if (formRef.current && !formRef.current.reportValidity()) return;
    setDir(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const goBack = () => {
    setDir(-1);
    setStep((s) => Math.max(s - 1, 0));
  };
  const goTo = (i) => {
    if (i < step) {
      setDir(-1);
      setStep(i);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Pressing Enter on an earlier step moves forward instead of submitting
    if (step < STEPS.length - 1) {
      goNext();
      return;
    }
    setIsSubmitting(true);
    setSubmissionError('');
    try {
      const payload = {
        guestName: formData.name.trim(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        property: formData.residence || DEFAULT_RESIDENCE,
        residence: formData.residence || DEFAULT_RESIDENCE,
        dates: formData.dates || 'Flexible Dates',
        guests: formData.guests || '2 Guests',
        message:
          formData.message.trim() ||
          `Booking inquiry for ${formData.residence} (${formData.dates || 'Flexible'}, ${formData.guests}).`,
        status: 'new',
      };
      await inquiryService.createInquiry(payload);
      setSubmitted(true);
    } catch (err) {
      console.error('Failed to submit inquiry:', err);
      setSubmissionError('We could not send your inquiry. Please try again or contact our concierge directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAll = () => {
    setSubmitted(false);
    setFormData(EMPTY_FORM);
    setStep(0);
    setDir(1);
  };

  const phoneRaw = CONTACT_INFO.phoneRaw || '+919899108543';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    CONTACT_INFO.address || ''
  )}`;

  const barItems = [
    {
      icon: Phone,
      color: 'bg-[#b9e36a]',
      label: 'Direct telephone',
      value: CONTACT_INFO.phone || '9899108543',
      href: `tel:${phoneRaw}`,
    },
    {
      icon: Mail,
      color: 'bg-[#f08a4b]',
      label: 'Official email',
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
    },
    { icon: Headset, color: 'bg-[#f6c945]', label: 'Live desk', value: '24/7 concierge' },
    { icon: Clock, color: 'bg-[#8fd3ec]', label: 'Response time', value: 'Under 2 hours' },
  ];

  return (
    <div ref={pageRef} className="w-full bg-[#f6ecd9] text-[#3b2a26] overflow-hidden font-sans selection:bg-[#d97736] selection:text-white">
      {/* 1. PHOTO HERO + FLOATING CONTACT BAR */}
      <section
        ref={heroRef}
        aria-label="Contact hero"
        className="relative bg-[#f6ecd9] pt-3 sm:pt-4 px-[10px] sm:px-4 pb-12 sm:pb-20 select-none"
      >
        <div className="relative w-full h-[calc(100dvh-24px)] sm:h-[calc(100dvh-32px)] min-h-[540px] max-h-[840px] rounded-[22px] md:rounded-[32px] overflow-hidden bg-[#3b2a26]">
          <video
            data-parallax="6"
            src="/videos/contact.mp4"
            poster="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Sanctuary mountain horizon video"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-x-0 top-0 h-64 sm:h-80 bg-gradient-to-b from-[#2b1e1a]/90 via-[#2b1e1a]/55 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 md:pt-32 text-center">
            <p data-hero-sub className="text-2xl sm:text-3xl text-[#f08a4b] mb-1 sm:mb-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]" style={script}>
              Direct royal concierge &amp; inquiries
            </p>
            <h1 data-hero-title className="font-cormorant font-semibold uppercase tracking-[0.02em] text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[0.98] text-[#f6ecd9] drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
              Connect with
              <span className="block italic font-medium normal-case mt-1 text-[#f6ecd9]/95">the royal concierge</span>
            </h1>
            <p data-hero-sub className="mt-4 max-w-xl mx-auto text-sm text-[#f6ecd9]/85 leading-relaxed hidden sm:block drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
              Available 24/7 for bespoke itineraries, private residence reservations and direct
              inquiries.
            </p>
          </div>
        </div>

        {/* Floating bar */}
        <div data-hero-cta className="relative z-20 -mt-14 sm:-mt-16 max-w-6xl mx-auto px-1 sm:px-4">
          <div data-reveal-grid className="rounded-[24px] sm:rounded-[30px] bg-[#fbf5e8] shadow-[0_24px_50px_rgba(59,42,38,0.25)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[#3b2a26]/15">
            {barItems.map((it) => {
              const Icon = it.icon;
              const inner = (
                <>
                  <span className={`${it.color} w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.18em] font-semibold text-[#3b2a26]/60">
                      {it.label}
                    </span>
                    <span className="block font-cormorant font-semibold text-xl leading-tight break-words">
                      {it.value}
                    </span>
                  </span>
                </>
              );
              return it.href ? (
                <a key={it.label} href={it.href} className="group flex items-center gap-3 p-4 sm:p-5">
                  {inner}
                </a>
              ) : (
                <div key={it.label} className="group flex items-center gap-3 p-4 sm:p-5">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. STEP-BY-STEP INQUIRY */}
      <section id="inquiry" aria-label="Inquiry" className="px-2.5 sm:px-4 pb-12 sm:pb-20 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="relative max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] text-[#f6ecd9] px-5 sm:px-10 lg:px-14 py-10 sm:py-14 overflow-hidden">
            <Flora
              type="sunflower"
              className="absolute -top-10 -right-10 sm:-top-14 sm:-right-14 w-24 sm:w-36 lg:w-44 rotate-[15deg] opacity-100"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left: message + live step list */}
              <div className="lg:col-span-5">
                <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                  Send us your inquiry
                </p>
                <h2 className="font-cormorant font-semibold uppercase text-4xl sm:text-5xl leading-[1] mt-1">
                  Begin your
                  <span className="block italic font-medium normal-case">royal escape</span>
                </h2>
                <p className="mt-5 text-sm text-[#f6ecd9]/75 font-light leading-relaxed max-w-md">
                  Submit your bespoke itinerary request directly to our central estate director or
                  connect with our personal concierge officers for immediate reservation guidance.
                </p>

                <ol className="mt-8">
                  {STEPS.map((s, i) => {
                    const done = submitted || i < step;
                    const current = !submitted && i === step;
                    return (
                      <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0">
                        {i < STEPS.length - 1 && (
                          <span
                            className={`absolute left-[17px] top-9 bottom-0 w-px transition-colors duration-500 ${done ? 'bg-[#f08a4b]' : 'bg-[#f6ecd9]/25'
                              }`}
                            aria-hidden="true"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => goTo(i)}
                          disabled={!(i < step) || submitted}
                          aria-label={`Go to step ${i + 1}: ${s.title}`}
                          className={`relative z-10 w-9 h-9 rounded-full shrink-0 flex items-center justify-center font-cormorant text-lg font-semibold transition-all duration-500 ${done
                            ? 'bg-[#f08a4b] text-[#3b2a26] cursor-pointer'
                            : current
                              ? 'bg-[#f6ecd9] text-[#3b2a26] scale-110'
                              : 'border border-[#f6ecd9]/35 text-[#f6ecd9]/60'
                            }`}
                        >
                          {done ? <Check className="w-4 h-4 stroke-[3]" /> : i + 1}
                        </button>
                        <div className={`transition-opacity duration-500 ${current || done ? 'opacity-100' : 'opacity-55'}`}>
                          <p className="font-cormorant font-semibold text-2xl leading-none">{s.title}</p>
                          <p className="text-xs text-[#f6ecd9]/65 mt-1.5">{s.hint}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Right: wizard card */}
              <div className="lg:col-span-7">
                <div className="relative rounded-[26px] bg-[#f6ecd9] text-[#3b2a26] overflow-hidden">
                  {/* progress bar */}
                  <div className="h-1.5 bg-[#3b2a26]/10" aria-hidden="true">
                    <div
                      className="h-full bg-[#d97736] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ width: submitted ? '100%' : `${((step + 1) / STEPS.length) * 100}%` }}
                    />
                  </div>

                  <div className="p-6 sm:p-10">
                    {submitted ? (
                      <div className="py-8 text-center space-y-5">
                        <div className="w-16 h-16 rounded-full bg-[#b9e36a] flex items-center justify-center mx-auto">
                          <Check className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="text-2xl text-[#d97736]" style={script}>
                            Inquiry transmitted
                          </p>
                          <h3 className="font-cormorant font-semibold text-3xl sm:text-4xl leading-tight">
                            Inquiry received, {formData.name || 'valued guest'}!
                          </h3>
                          <p className="mt-3 text-sm text-[#6b574d] font-light leading-relaxed max-w-md mx-auto">
                            Your request for{' '}
                            <strong className="font-semibold text-[#3b2a26]">{formData.residence}</strong> has
                            been logged. Our priority desk will connect with you shortly.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={resetAll}
                          className="text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-60 transition-opacity cursor-pointer"
                        >
                          Submit another inquiry
                        </button>
                      </div>
                    ) : (
                      <form ref={formRef} onSubmit={handleSubmit}>
                        {submissionError && (
                          <p role="alert" className="mb-4 text-sm text-red-700">
                            {submissionError}
                          </p>
                        )}
                        <div className="flex items-baseline justify-between gap-4 mb-6">
                          <div>
                            <p className="text-2xl text-[#d97736] leading-none" style={script}>
                              Step {step + 1} of {STEPS.length}
                            </p>
                            <h3 className="font-cormorant font-semibold text-3xl sm:text-4xl leading-tight mt-1">
                              {STEPS[step].title}
                            </h3>
                          </div>
                          <span className="font-cormorant text-xl text-[#3b2a26]/40">
                            {String(step + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <div className="min-h-[250px]">
                          <AnimatePresence mode="wait" initial={false} custom={dir}>
                            <motion.div
                              key={step}
                              initial={{ opacity: 0, x: dir * 28 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: dir * -28 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              className="space-y-6"
                            >
                              {step === 0 && (
                                <>
                                  <div>
                                    <label className={labelClass} htmlFor="c-name">Full name *</label>
                                    <input
                                      id="c-name"
                                      type="text"
                                      required
                                      name="name"
                                      autoComplete="name"
                                      value={formData.name}
                                      onChange={(e) => setField('name', e.target.value)}
                                      placeholder="Elena Vance"
                                      className={fieldClass}
                                    />
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                                    <div>
                                      <label className={labelClass} htmlFor="c-email">Email address *</label>
                                      <input
                                        id="c-email"
                                        type="email"
                                        required
                                        name="email"
                                        autoComplete="email"
                                        value={formData.email}
                                        onChange={(e) => setField('email', e.target.value)}
                                        placeholder="elena.vance@residence.com"
                                        className={fieldClass}
                                      />
                                    </div>
                                    <div>
                                      <label className={labelClass} htmlFor="c-phone">Telephone number *</label>
                                      <input
                                        id="c-phone"
                                        type="tel"
                                        required
                                        name="phone"
                                        autoComplete="tel"
                                        value={formData.phone}
                                        onChange={(e) => setField('phone', e.target.value)}
                                        placeholder="+91 98991 08543"
                                        className={fieldClass}
                                      />
                                    </div>
                                  </div>
                                </>
                              )}

                              {step === 1 && (
                                <>
                                  <div>
                                    <label className={labelClass} htmlFor="c-res">Destination circuit</label>
                                    <div className="relative">
                                      <select
                                        id="c-res"
                                        name="residence"
                                        value={formData.residence}
                                        onChange={(e) => setField('residence', e.target.value)}
                                        className={`${fieldClass} appearance-none pr-8 cursor-pointer`}
                                      >
                                        {DESTINATION_GROUPS.map((g) => (
                                          <optgroup key={g.label} label={g.label}>
                                            {g.options.map((o) => (
                                              <option key={o} value={o}>
                                                {o}
                                              </option>
                                            ))}
                                          </optgroup>
                                        ))}
                                      </select>
                                      <ChevronDown className="w-4 h-4 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#d97736]" />
                                    </div>
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                                    <div>
                                      <label className={labelClass} htmlFor="c-dates">Target dates / season</label>
                                      <input
                                        id="c-dates"
                                        type="text"
                                        name="dates"
                                        value={formData.dates}
                                        onChange={(e) => setField('dates', e.target.value)}
                                        placeholder="e.g. October 12 – 18, 2026"
                                        className={fieldClass}
                                      />
                                    </div>
                                    <div>
                                      <label className={labelClass} htmlFor="c-guests">Party size</label>
                                      <div className="relative">
                                        <select
                                          id="c-guests"
                                          name="guests"
                                          value={formData.guests}
                                          onChange={(e) => setField('guests', e.target.value)}
                                          className={`${fieldClass} appearance-none pr-8 cursor-pointer`}
                                        >
                                          {PARTY_SIZES.map((p) => (
                                            <option key={p} value={p}>
                                              {p}
                                            </option>
                                          ))}
                                        </select>
                                        <ChevronDown className="w-4 h-4 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#d97736]" />
                                      </div>
                                    </div>
                                  </div>
                                </>
                              )}

                              {step === 2 && (
                                <>
                                  <div>
                                    <label className={labelClass} htmlFor="c-msg">
                                      Special requests / culinary &amp; transit preferences
                                    </label>
                                    <div className="relative">
                                      <textarea
                                        id="c-msg"
                                        rows={3}
                                        name="message"
                                        value={formData.message}
                                        onChange={(e) => {
                                          if (e.target.value.length <= 500) setField('message', e.target.value);
                                        }}
                                        placeholder="Please let us know about dietary preferences, royal transfers, or celebration milestones..."
                                        className={`${fieldClass} resize-none pb-6 leading-relaxed`}
                                      />
                                      <span className="absolute right-0 bottom-2 text-[10px] text-[#3b2a26]/50 pointer-events-none">
                                        {(formData.message || '').length}/500
                                      </span>
                                    </div>
                                  </div>

                                  <div>
                                    <p className="text-xl text-[#d97736] leading-none" style={script}>
                                      Your summary
                                    </p>
                                    <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] uppercase tracking-wider font-semibold">
                                      <span className="rounded-full bg-[#b9e36a] px-3 py-1.5">{formData.name}</span>
                                      <span className="rounded-full bg-[#f08a4b] px-3 py-1.5 max-w-full truncate">
                                        {formData.residence}
                                      </span>
                                      <span className="rounded-full bg-[#f6c945] px-3 py-1.5">
                                        {formData.dates || 'Flexible dates'}
                                      </span>
                                      <span className="rounded-full bg-[#8fd3ec] px-3 py-1.5">{formData.guests}</span>
                                    </div>
                                  </div>
                                </>
                              )}
                            </motion.div>
                          </AnimatePresence>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-5">
                            {step < STEPS.length - 1 ? (
                              <button
                                type="button"
                                onClick={goNext}
                                className="group inline-flex items-center gap-3 pl-8 pr-2.5 py-2.5 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                              >
                                <span>Continue</span>
                                <span className="w-9 h-9 rounded-full bg-[#f6ecd9] text-[#3b2a26] flex items-center justify-center">
                                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </span>
                              </button>
                            ) : (
                              <button
                                type="submit"
                                disabled={isSubmitting}
                                className="group inline-flex items-center gap-3 pl-8 pr-2.5 py-2.5 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:hover:translate-y-0"
                              >
                                {isSubmitting ? (
                                  <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Transmitting...</span>
                                  </>
                                ) : (
                                  <>
                                    <span>Transmit inquiry</span>
                                    <span className="w-9 h-9 rounded-full bg-[#f6ecd9] text-[#3b2a26] flex items-center justify-center">
                                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </span>
                                  </>
                                )}
                              </button>
                            )}

                            {step > 0 && (
                              <button
                                type="button"
                                onClick={goBack}
                                className="text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-60 transition-opacity cursor-pointer"
                              >
                                Back
                              </button>
                            )}
                          </div>

                          <p className="flex items-center gap-1.5 text-xs text-[#6b574d]">
                            <Lock className="w-3.5 h-3.5 text-[#d97736]" />
                            <span>Your information is secure with us.</span>
                          </p>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. HOW IT WORKS */}
      <section aria-label="How it works" className="px-2.5 sm:px-4 pb-12 sm:pb-20">
        <div className="max-w-7xl mx-auto px-2 sm:px-6">
          <ScrollReveal direction="up">
            <p className="text-2xl sm:text-3xl text-[#d97736] mb-1" style={script}>
              Simple &amp; seamless
            </p>
            <h2 className="font-cormorant font-semibold text-4xl sm:text-6xl leading-[0.98] uppercase tracking-[0.01em]">
              How it
              <span className="block italic font-medium normal-case">works</span>
            </h2>
          </ScrollReveal>

          <div className="relative mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            <div
              className="hidden md:block absolute top-6 left-[8%] right-[8%] h-px bg-[#3b2a26]/25"
              aria-hidden="true"
            />
            {HOW_IT_WORKS.map((h, i) => (
              <ScrollReveal key={h.title} direction="up" delay={i * 100}>
                <div className="group relative">
                  <span className="relative z-10 w-12 h-12 rounded-full bg-[#f6ecd9] border border-[#3b2a26]/40 flex items-center justify-center font-cormorant text-2xl font-semibold transition-colors duration-300 group-hover:bg-[#3b2a26] group-hover:text-[#f6ecd9]">
                    {i + 1}
                  </span>
                  <h3 className="font-cormorant font-semibold text-2xl sm:text-3xl mt-5">{h.title}</h3>
                  <p className="mt-2 text-sm text-[#6b574d] font-light leading-relaxed max-w-xs">
                    {h.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ARRIVAL BAND */}
      <section aria-label="Invitation" className="px-2.5 sm:px-4 pb-12 sm:pb-20">
        <ScrollReveal direction="up">
          <div className="relative max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] text-[#f6ecd9] px-6 sm:px-14 py-12 sm:py-16 overflow-hidden">
            <Flora
              type="leaf"
              className="absolute -bottom-8 -left-8 w-24 sm:w-36 lg:w-44 -rotate-[14deg] opacity-100"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7">
                <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                  An invitation
                </p>
                <h2 className="mt-2 font-cormorant font-semibold uppercase text-4xl sm:text-6xl leading-[0.98]">
                  We await
                  <span className="block italic font-medium normal-case">your arrival</span>
                </h2>
                <p className="mt-5 text-sm sm:text-base text-[#f6ecd9]/75 font-light leading-relaxed max-w-lg">
                  Step away from the noise of the world. Connect with our dedicated concierge today to
                  curate your private holiday stay.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href="tel:+919876543210"
                    className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#f6ecd9] text-[#3b2a26] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Call direct concierge</span>
                    <span className="w-8 h-8 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                  <Link
                    to="/offers"
                    className="text-xs uppercase tracking-[0.2em] font-semibold border-b border-[#f6ecd9]/60 pb-0.5 hover:opacity-60 transition-opacity"
                  >
                    Explore offers
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#3b2a26]">
                  <span className="rounded-full bg-[#b9e36a] px-3.5 py-1.5">24/7 dedicated service</span>
                  <span className="rounded-full bg-[#f08a4b] px-3.5 py-1.5">Bespoke itineraries</span>
                  <span className="rounded-full bg-[#f6c945] px-3.5 py-1.5">Guaranteed seclusion</span>
                </div>
              </div>

              {/* Tilted address card */}
              <div className="lg:col-span-5">
                <div className="relative max-w-md mx-auto lg:mx-0 lg:ml-auto">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-3 translate-y-3 rotate-[3deg] rounded-[24px] bg-[#f6c945]"
                  />
                  <div className="relative rotate-[-2deg] hover:rotate-0 transition-transform duration-500 rounded-[24px] bg-[#f6ecd9] text-[#3b2a26] p-6 sm:p-8 shadow-[0_18px_36px_rgba(0,0,0,0.3)]">
                    <span className="w-11 h-11 rounded-full bg-[#f08a4b] flex items-center justify-center">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <p className="mt-4 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#3b2a26]/60">
                      Registered &amp; operational address
                    </p>
                    <p className="font-cormorant font-semibold text-2xl sm:text-3xl leading-tight mt-1">
                      {CONTACT_INFO.legalEntityName}
                    </p>
                    <p className="mt-2 text-sm text-[#6b574d] leading-relaxed">{CONTACT_INFO.address}</p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-60 transition-opacity"
                    >
                      Open in Maps
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <style>{`
        @keyframes contSlowZoom { from { transform: scale(1); } to { transform: scale(1.07); } }
        @keyframes contFadeUp { from { opacity: 0; translate: 0 18px; } to { opacity: 1; translate: 0 0; } }
        .animate-contSlowZoom { animation: contSlowZoom 14s ease-out forwards; }
        .animate-contFadeUp { animation: contFadeUp .9s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .animate-contFadeUpDelayed { animation: contFadeUp .9s cubic-bezier(0.22, 1, 0.36, 1) .25s both; }
        @media (prefers-reduced-motion: reduce) {
          .animate-contSlowZoom, .animate-contFadeUp, .animate-contFadeUpDelayed { animation: none !important; }
        }
      `}</style>
    </div>
  );
}