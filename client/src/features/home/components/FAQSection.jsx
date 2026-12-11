import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Flora from '../../../components/common/Flora';
import { Plus, Minus } from 'lucide-react';
import { useGsapPage } from '../../../hooks/useGsapAnimations';

// Removed imports (not used in this design):
// HelpCircle, ArrowRight, Link, getWhatsAppBookingUrl, ScrollReveal, RoyalOrnamentDivider, IndianArtBackground

/* Design tokens (Havanza palette) */
const CREAM = '#FBF1E1';
const ESPRESSO = '#43322D';
const ORANGE = '#E8651A';
const CARD_COLORS = ['#A8E86B', '#FF9F5A', '#FFD966', '#6CCBF5'];

// Put FAQ.png in your public/images folder
const TRAVELER_IMG = '/images/FAQ.png';

const FONT_DISPLAY = "'Playfair Display', Georgia, serif";
const FONT_SCRIPT = "'Yellowtail', cursive";
const FONT_BODY = "'DM Sans', system-ui, sans-serif";

const FAQS = [
  {
    q: 'How do I reserve a stay?',
    a: 'Book on our website, or message our 24/7 concierge desk on WhatsApp or by phone for tailored rates and itineraries.',
  },
  {
    q: 'What are the check-in and check-out times?',
    a: 'Check-in starts at 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out are possible on request, subject to availability.',
  },
  {
    q: 'Is breakfast included?',
    a: 'Yes, our signature stays include a daily breakfast made with fresh regional ingredients. Meal plans and fine dining packages are available at every property.',
  },
  {
    q: 'Do you arrange transfers and tours?',
    a: 'Yes. We offer chauffeur transfers from nearby airports and stations, plus private heritage tours, safaris and boat rides.',
  },
  {
    q: 'What is the cancellation policy?',
    a: 'Cancel up to 72 hours before arrival for a full refund, or move your dates to another day in the season.',
  },
  {
    q: 'Can you host weddings and events?',
    a: 'Yes. Our banquet halls, lawns and boardrooms host 20 to 800 guests, with decor and catering handled by our team.',
  },
  {
    q: 'Are the villas suitable for families?',
    a: 'Yes. Pool villas and suites are child-friendly, with kids play zones, babysitting on request and menus for young guests.',
  },
  {
    q: 'Can you plan a multi-city circuit?',
    a: 'Yes. We build circuits such as Rajasthan Palaces, Himalayan Heights or Kerala Backwaters, with transfers between properties and concierge support.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  useGsapPage(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-14 overflow-hidden"
      style={{ background: CREAM, color: ESPRESSO, fontFamily: FONT_BODY }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,500;1,400;1,500&family=Yellowtail&display=swap');
      `}</style>

      <Flora
        type="leaf"
        className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 w-24 sm:w-32 lg:w-40 -rotate-[18deg] opacity-50"
      />

      <div className="relative z-10 max-w-7xl mx-auto grid gap-10 lg:gap-14 lg:grid-cols-[minmax(0,9fr)_minmax(0,13fr)] items-center">
        {/* ----------------------------------------------------------- */}
        {/* LEFT: traveler PNG aligned with the FAQ list (sticky)       */}
        {/* ----------------------------------------------------------- */}
        <div data-reveal className="lg:sticky lg:top-24 flex justify-center">
          <figure data-image-reveal className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute left-[18%] right-[6%] top-[16%] bottom-0 rounded-t-[999px]"
              style={{ background: CARD_COLORS[3] }}
            />
            <img
              src={TRAVELER_IMG}
              alt="Smiling traveler with a backpack and camera, pointing toward the questions"
              loading="lazy"
              className="relative block w-full h-auto"
            />
          </figure>
        </div>

        {/* ----------------------------------------------------------- */}
        {/* RIGHT: hairline accordion                                    */}
        {/* ----------------------------------------------------------- */}
        <div data-reveal className="border-t" style={{ borderColor: `${ESPRESSO}55` }}>
          {FAQS.map((faq, idx) => {
            const isOpen = idx === openIndex;
            const accent = CARD_COLORS[idx % CARD_COLORS.length];
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={faq.q}
                className="border-b transition-colors"
                style={{
                  borderColor: `${ESPRESSO}55`,
                  background: isOpen ? `${accent}33` : 'transparent',
                }}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="group w-full px-1 sm:px-4 py-4 text-left flex items-center justify-between gap-5 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                    style={{ outlineColor: ORANGE }}
                  >
                    <span
                      className="italic text-lg sm:text-xl leading-snug transition-transform duration-300 group-hover:translate-x-1"
                      style={{ fontFamily: FONT_DISPLAY }}
                    >
                      {faq.q}
                    </span>
                    <span
                      className="w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors"
                      style={{
                        borderColor: ESPRESSO,
                        background: isOpen ? ESPRESSO : 'transparent',
                        color: isOpen ? CREAM : ESPRESSO,
                      }}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-1 sm:px-4 pb-5 pr-14 sm:pr-20 text-sm leading-relaxed max-w-xl">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}