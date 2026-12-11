import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Loader2,
  MapPin,
  MessageSquare,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import ScrollReveal from '../../components/common/ScrollReveal';
import Flora from '../../components/common/Flora';
import { BANQUET_SPECIALIZATIONS } from '../../data/banquetSpecializations';
import { inquiryService } from '../../services/inquiryService';
import { getWhatsAppBookingUrl } from '../../data/contact';
import { useGsapPage, useHeroIntro } from '../../hooks/useGsapAnimations';

/*
  PAGE LAYOUT (Havanza editorial style, "new era" version)
  1. Immersive hero      (full-bleed looping video, editorial title bottom-left, glass quick-facts card)
  2. Signature highlights (arch-shaped photo + large serif numbered rows)
  3. Other occasions     (horizontal snap scroller of photo cards, current one marked)
  4. Inquiry card        (photo panel with intro on the left, underline-style form on the right)
*/

const script = { fontFamily: "'Caveat', cursive" };
const pad = (n) => String(n).padStart(2, '0');

const fieldClass =
  'w-full bg-transparent border-b border-[#3b2a26]/25 focus:border-[#d97736] py-2.5 text-sm text-[#3b2a26] placeholder:text-[#3b2a26]/40 focus:outline-none transition-colors';
const labelClass =
  'block text-[10px] uppercase tracking-[0.18em] font-semibold text-[#3b2a26]/65 mb-1';

export default function BanquetDetail() {
  const { slug } = useParams();
  const spec = BANQUET_SPECIALIZATIONS.find((s) => s.id === slug);
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  useHeroIntro(heroRef, Boolean(spec));
  useGsapPage(pageRef, [slug]);

  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    phone: '',
    city: '',
    destination: 'Rajasthan (Jaipur & Udaipur)',
    guestCount: '250 Guests',
    eventDate: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState(null);
  const [submissionError, setSubmissionError] = useState('');

  useEffect(() => {
    if (spec) {
      setSubmittedInquiry(null);
      setFormData((prev) => ({
        ...prev,
        message: `Interested in ${spec.title} (${spec.tagline}).`,
      }));
    }
  }, [spec]);

  // Start each occasion page at the top
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!spec) {
    return <Navigate to="/banquet" replace />;
  }

  const IconComp = spec.icon;
  const specIdx = BANQUET_SPECIALIZATIONS.findIndex((s) => s.id === spec.id);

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
        property: `${spec.title} — ${formData.destination}`,
        city: formData.city,
        guestCount: formData.guestCount,
        eventDate: formData.eventDate,
        message: `[OCCASION: ${spec.title}] | [GUESTS: ${formData.guestCount}] | [HOST CITY: ${formData.city || 'N/A'}] | [DATE: ${formData.eventDate || 'Flexible'}] | [DETAILS: ${formData.message || 'Banquet Inquiry'}]`,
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

  return (
    <div ref={pageRef} className="w-full bg-[#f6ecd9] text-[#3b2a26] overflow-hidden font-sans selection:bg-[#d97736] selection:text-white">
      {/* 1. IMMERSIVE HERO */}
      <div className="relative bg-[#f6ecd9] px-[10px] sm:px-4 pt-3 sm:pt-4 pb-6 sm:pb-10 select-none">
        <section
          ref={heroRef}
          aria-label={spec.title}
          className="relative min-h-[540px] sm:min-h-[calc(100dvh-32px)] lg:h-[calc(100dvh-32px)] lg:max-h-[840px] rounded-[22px] md:rounded-[32px] overflow-hidden bg-[#241916] text-[#f6ecd9] pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-8 flex flex-col"
        >
          <video
            key={spec.id}
            data-parallax="6"
            src={spec.video}
            poster={spec.image}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={`${spec.title} showcase video`}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#241916]/70 via-[#241916]/30 to-[#241916]/90 pointer-events-none"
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

          <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 flex flex-col justify-between gap-6 lg:gap-10">
            <Link
              to="/banquet"
              data-link-underline
              className="self-start inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#f6ecd9]/85 hover:text-[#f08a4b] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to all {BANQUET_SPECIALIZATIONS.length} banquet options
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-8">
                <p data-hero-sub className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                  {spec.tagline}
                </p>
                <h1 data-hero-title className="mt-1 font-cormorant font-semibold uppercase text-[2.4rem] sm:text-6xl lg:text-[5.5rem] leading-[0.94] tracking-[0.01em]">
                  {spec.title}
                </h1>
                <p data-hero-sub className="mt-5 max-w-xl text-sm sm:text-base text-[#f6ecd9]/80 leading-relaxed font-light">
                  {spec.description}
                </p>
              </div>

              {/* Glass quick facts */}
              <div data-hero-cta className="lg:col-span-4">
                <div className="rounded-[24px] border border-[#f6ecd9]/20 bg-[#f6ecd9]/10 backdrop-blur-md p-5 sm:p-6">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-full bg-[#b9e36a] text-[#3b2a26] flex items-center justify-center shrink-0">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#f6ecd9]/65">
                          Capacity
                        </p>
                        <p className="font-cormorant font-semibold text-2xl leading-tight">
                          {spec.capacity}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-full bg-[#f6c945] text-[#3b2a26] flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#f6ecd9]/65">
                          Popular locations
                        </p>
                        <p className="font-cormorant font-semibold text-2xl leading-tight">
                          {spec.locations}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-[#f6ecd9]/20 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a
                      href="#banquet-inquiry"
                      className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#f6ecd9] hover:bg-white text-[#3b2a26] text-[11px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Inquire now</span>
                      <span className="w-8 h-8 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                    <a
                      href={getWhatsAppBookingUrl(
                        `Hello Country Holidays Hotels & Resorts, I would like to inquire about ${spec.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#f6ecd9]/50 pb-0.5 hover:border-[#f08a4b] hover:text-[#f08a4b] transition-colors"
                    >
                      WhatsApp advisor
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. SIGNATURE HIGHLIGHTS */}
      <section aria-label="Signature highlights" className="px-2.5 sm:px-4 py-10 sm:py-20">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <ScrollReveal direction="up">
              <div className="relative max-w-[440px] w-full mx-auto">
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[32px] ${spec.accent}`}
                />
                <div className="relative aspect-[3/4] rounded-t-[999px] rounded-b-[32px] overflow-hidden bg-[#241916] shadow-[0_28px_60px_rgba(59,42,38,0.3)]">
                  <img
                    src={spec.image}
                    alt={spec.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#241916]/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fbf5e8]/95 text-[#3b2a26] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider">
                      <Users className="w-3 h-3" />
                      {spec.capacity}
                    </span>
                    <span className="font-cormorant text-2xl text-[#f6ecd9]">
                      {pad(specIdx + 1)}
                      <span className="text-[#f6ecd9]/50"> / {pad(BANQUET_SPECIALIZATIONS.length)}</span>
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal direction="up">
              <p className="text-2xl sm:text-3xl text-[#d97736]" style={script}>
                Curated for your occasion
              </p>
              <h2 className="font-cormorant font-semibold uppercase text-4xl sm:text-6xl leading-[0.98]">
                Signature
                <span className="block italic font-medium normal-case">highlights</span>
              </h2>
            </ScrollReveal>

            <ul className="mt-8 border-t border-[#3b2a26]/20">
              {spec.highlights.map((item, idx) => (
                <li key={item}>
                  <ScrollReveal direction="up" delay={idx * 70}>
                    <div className="group flex items-center gap-4 sm:gap-6 py-5 sm:py-6 border-b border-[#3b2a26]/20">
                      <span className="font-cormorant text-xl w-8 shrink-0 text-[#3b2a26]/40 group-hover:text-[#d97736] transition-colors">
                        {pad(idx + 1)}
                      </span>
                      <span className="flex-1 font-cormorant font-semibold text-2xl sm:text-4xl leading-tight group-hover:italic group-hover:translate-x-2 transition-all duration-500">
                        {item}
                      </span>
                      <span
                        className={`${spec.accent} w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-[#3b2a26]`}
                      >
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      </span>
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ul>

            <ScrollReveal direction="up" delay={200}>
              <a
                href="#banquet-inquiry"
                className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:border-[#d97736] hover:text-[#d97736] transition-colors"
              >
                Inquire for {spec.title}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. OTHER OCCASIONS */}
      <section aria-label="Other banquet options" className="px-2.5 sm:px-4 pb-10 sm:pb-20">
        <ScrollReveal direction="up">
          <div className="max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] bg-[#3b2a26] text-[#f6ecd9] px-5 sm:px-10 lg:px-12 py-10 sm:py-14 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#f6ecd9]/15">
              <div>
                <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                  Explore other occasions
                </p>
                <h2 className="font-cormorant font-semibold uppercase text-3xl sm:text-5xl leading-[0.98] mt-1">
                  More <span className="italic font-medium normal-case">celebrations</span>
                </h2>
              </div>
              <Link
                to="/banquet"
                className="group self-start sm:self-auto inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-[#f6ecd9]/10 hover:bg-[#f6ecd9] text-[#f6ecd9] hover:text-[#3b2a26] border border-[#f6ecd9]/25 text-[11px] uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                <span>View all 7</span>
                <span className="w-7 h-7 rounded-full bg-[#f6ecd9] text-[#3b2a26] group-hover:bg-[#3b2a26] group-hover:text-[#f6ecd9] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {BANQUET_SPECIALIZATIONS.map((item, idx) => {
                const active = item.id === spec.id;
                const ItemIcon = item.icon;
                return (
                  <Link
                    key={item.id}
                    to={`/banquet/${item.id}`}
                    aria-current={active ? 'page' : undefined}
                    className={`group flex flex-col justify-between rounded-[22px] p-3 pb-4 transition-all duration-300 ${
                      active
                        ? 'bg-[#fbf5e8] text-[#3b2a26] ring-2 ring-[#f08a4b] shadow-[0_18px_36px_rgba(0,0,0,0.3)]'
                        : 'bg-[#f6ecd9]/8 hover:bg-[#fbf5e8] text-[#f6ecd9] hover:text-[#3b2a26] border border-[#f6ecd9]/12 hover:-translate-y-1'
                    }`}
                  >
                    <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden bg-[#241916]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-2.5 left-2.5 ${item.accent} text-[#3b2a26] rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1`}
                      >
                        <ItemIcon className="w-3 h-3" />
                        {pad(idx + 1)}
                      </span>
                      {active && (
                        <span className="absolute top-2.5 right-2.5 rounded-full bg-[#3b2a26] text-[#f6ecd9] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
                          Viewing
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 px-1.5 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-lg text-[#f08a4b] group-hover:text-[#d97736] leading-none truncate" style={script}>
                          {item.tagline}
                        </p>
                        <h3 className="mt-1 font-cormorant font-semibold text-2xl leading-tight truncate">
                          {item.title}
                        </h3>
                        <p
                          className={`mt-1 text-[11px] uppercase tracking-wider font-semibold ${
                            active ? 'text-[#3b2a26]/65' : 'text-[#f6ecd9]/60 group-hover:text-[#3b2a26]/65'
                          }`}
                        >
                          {item.capacity}
                        </p>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          active
                            ? 'bg-[#3b2a26] text-[#f6ecd9]'
                            : 'bg-[#f6ecd9]/15 text-[#f6ecd9] group-hover:bg-[#3b2a26] group-hover:text-[#f6ecd9]'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. INQUIRY */}
      <section
        id="banquet-inquiry"
        aria-label="Banquet inquiry"
        className="relative px-2.5 sm:px-4 pb-12 sm:pb-20 scroll-mt-20"
      >
        <Flora
          type="leaf"
          className="absolute -bottom-4 -left-6 sm:bottom-2 sm:-left-8 w-24 sm:w-36 lg:w-44 -rotate-[16deg] opacity-100 z-20"
        />
        <ScrollReveal direction="up">
          <div className="relative z-10 max-w-7xl mx-auto rounded-[22px] sm:rounded-[32px] overflow-hidden bg-[#fbf5e8] shadow-[0_24px_56px_rgba(59,42,38,0.2)] grid grid-cols-1 lg:grid-cols-12">
            {/* Photo panel */}
            <div className="relative lg:col-span-5 min-h-[320px] lg:min-h-full bg-[#241916] text-[#f6ecd9]">
              <img
                src={spec.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#241916]/90 via-[#241916]/45 to-[#241916]/30"
                aria-hidden="true"
              />
              <span
                className={`absolute top-5 left-5 ${spec.accent} text-[#3b2a26] rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5`}
              >
                <IconComp className="w-3 h-3" />
                {spec.capacity}
              </span>
              <div className="relative h-full flex flex-col justify-end p-6 sm:p-10 pt-24">
                <p className="text-2xl sm:text-3xl text-[#f08a4b]" style={script}>
                  Quick banquet inquiry
                </p>
                <h2 className="font-cormorant font-semibold uppercase text-4xl sm:text-5xl leading-[1] mt-1">
                  Plan your
                  <span className="block italic font-medium normal-case">{spec.title}</span>
                </h2>
                <p className="mt-4 text-sm text-[#f6ecd9]/80 font-light leading-relaxed max-w-sm">
                  Share your tentative dates and guest count. Our event director will respond with
                  curated venue layouts and proposals.
                </p>
                <a
                  href={getWhatsAppBookingUrl(
                    `Hello Country Holidays Hotels & Resorts, I would like to discuss ${spec.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 self-start inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#f6ecd9]/60 pb-0.5 hover:opacity-60 transition-opacity"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Prefer chatting? WhatsApp advisor
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12">
              {submittedInquiry ? (
                <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center space-y-4">
                  <span className="w-16 h-16 rounded-full bg-[#b9e36a] flex items-center justify-center">
                    <Sparkles className="w-7 h-7" />
                  </span>
                  <p className="text-2xl text-[#d97736]" style={script}>
                    Inquiry transmitted
                  </p>
                  <h3 className="font-cormorant font-semibold text-3xl sm:text-4xl leading-tight">
                    Inquiry received
                  </h3>
                  <p className="text-sm text-[#6b574d] font-light leading-relaxed max-w-md">
                    Thank you, <strong className="font-semibold text-[#3b2a26]">{submittedInquiry.guestName}</strong>.
                    Our banquet team will reach out shortly regarding{' '}
                    <strong className="font-semibold text-[#3b2a26]">{spec.title}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedInquiry(null)}
                    className="text-[11px] uppercase tracking-[0.18em] font-semibold border-b border-[#3b2a26]/50 pb-0.5 hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="space-y-6">
                  {submissionError && (
                    <p role="alert" className="text-sm text-red-700">
                      {submissionError}
                    </p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                      <label className={labelClass} htmlFor="guestName">Full name *</label>
                      <input
                        id="guestName"
                        name="guestName"
                        type="text"
                        required
                        value={formData.guestName}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="phone">Phone / WhatsApp *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98XXX XXXXX"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="email">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="guestCount">Estimated guests</label>
                      <input
                        id="guestCount"
                        name="guestCount"
                        type="text"
                        value={formData.guestCount}
                        onChange={handleInputChange}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="destination">Preferred region</label>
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
                      </select>
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="eventDate">Tentative date</label>
                      <input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className={`${fieldClass} cursor-pointer`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="message">Additional details</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center gap-3 pl-8 pr-2.5 py-2.5 rounded-full bg-[#3b2a26] hover:bg-[#241916] text-[#f6ecd9] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:hover:translate-y-0"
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
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>

      <style>{`
        @keyframes bdZoom { from { transform: scale(1); } to { transform: scale(1.08); } }
        @keyframes bdFadeUp { from { opacity: 0; translate: 0 22px; } to { opacity: 1; translate: 0 0; } }
        .animate-bdZoom { animation: bdZoom 18s ease-out forwards; }
        .animate-bdFadeUp { animation: bdFadeUp .9s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .animate-bdZoom, .animate-bdFadeUp { animation: none !important; }
        }
      `}</style>
    </div>
  );
}