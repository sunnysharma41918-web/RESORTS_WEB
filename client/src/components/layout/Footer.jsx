import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../../data/contact';
import BrandLogo from '../common/BrandLogo';
import EditorialHeritageStamp from '../common/EditorialHeritageStamp';
import { RoyalOrnamentDivider, IndianJaaliBorder, RoyalBackgroundCurves } from '../common/RoyalOrnamentDivider';
import IndianArtBackground from '../common/IndianArtBackground';

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

// TODO: replace the placeholder handles with your real profile URLs
const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com', img: '/images/icon_3d_instagram.jpg' },
  {
    name: 'WhatsApp',
    href: `https://wa.me/${(CONTACT_INFO.phoneRaw || '919899108543').replace(/[^0-9]/g, '')}`,
    img: '/images/icon_3d_whatsapp.jpg',
  },
  { name: 'YouTube', href: 'https://youtube.com', img: '/images/icon_3d_youtube.jpg' },
  { name: 'Facebook', href: 'https://facebook.com', img: '/images/icon_3d_facebook.jpg' },
];

const navLinks = [
  { label: 'Discover Stays', to: '/' },
  { label: 'Our Destinations', to: '/destinations' },
  { label: 'Royal Heritage', to: '/about' },
  { label: 'Offers & Packages', to: '/offers' },
  { label: 'Celebrations & Weddings', to: '/celebrations' },
  { label: 'Visual Gallery', to: '/gallery' },
  { label: 'Concierge Desk', to: '/contact' },
];

const CASHFREE_PAY_URL = 'https://payments.cashfree.com/forms/countryholidays';
const CASHFREE_LOGO = 'https://cashfreelogo.cashfree.com/assets_images/cfbrand/cf_logo.svg';

const socialIconClass =
  'w-10 h-10 sm:w-11 sm:h-11 rounded-xl p-0.5 border border-[#B38738]/40 hover:border-[#E8C97E] bg-gradient-to-br from-[#E8C97E]/30 to-transparent hover:shadow-[0_4px_16px_rgba(179,135,56,0.35)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 block overflow-hidden cursor-pointer';

const columnHeadingClass =
  'flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#C5A880]';

/* ------------------------------------------------------------------ */
/* COMPONENT                                                           */
/* ------------------------------------------------------------------ */

export default function Footer() {
  return (
    <footer className="relative bg-[#FAF6F0] dark:bg-[#14110E] text-[#2A1F17] dark:text-[#F3EEE0] border-t border-[#8F6B2E]/30 pt-20 pb-10 px-6 sm:px-12 lg:px-16 overflow-hidden transition-colors duration-300 font-glacial">
      <style>{`
        @import url('https://fonts.cdnfonts.com/css/glacial-indifference');
        .font-glacial {
          font-family: 'Glacial Indifference', 'Plus Jakarta Sans', system-ui, sans-serif;
        }
      `}</style>

      {/* Indian Heritage Art: Palace Jaali Lattice, Royal Mandala & Arch Motifs */}
      <IndianArtBackground variant="full" opacity="opacity-[0.05] dark:opacity-[0.075]" showMandala={true} />

      {/* Indian Jaali Lace Top Accent */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <IndianJaaliBorder position="top" />
      </div>

      {/* Trajectory Background Spline */}
      <RoyalBackgroundCurves />

      {/* Subtle Brand Red & Gold Ambient Glows */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#C5A880]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[400px] h-[200px] bg-[#FF1F02]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* ============================================================ */}
      {/* MAIN FOOTER CONTENT                                          */}
      {/* ============================================================ */}
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">

        {/* Editorial Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

          {/* Column 1: Brand Logo, Description & Social Icons (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <Link to="/" className="inline-block hover:opacity-90 transition-opacity">
              <BrandLogo size="lg" animated={true} />
            </Link>

            <p className="text-xs sm:text-sm font-light dark:text-[#EAE5D9] text-[#2D2823] leading-relaxed max-w-sm">
              A high-altitude architectural sanctuary dedicated to the unhurried life. Set high along the mountain ridge where royal heritage and tranquility are preserved.
            </p>

            <div className="space-y-3 pt-2">
              <span className="text-[10px] font-cinzel font-bold uppercase tracking-widest text-[#B38738] dark:text-[#E8C97E] block">
                ✦ FOLLOW OUR ROYAL CHANNELS
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ name, href, img }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className={socialIconClass}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Contact Information (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className={columnHeadingClass}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
              <span>DIRECT ROYAL CONCIERGE</span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm dark:text-[#EAE5D9] text-[#2D2823] font-light leading-relaxed">
              <div>
                <span className="text-[10px] font-mono dark:text-[#C5A880]/80 text-[#8C7355] uppercase tracking-widest block">
                  Telephone / Concierge
                </span>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="hover:text-[#C5A880] transition-colors font-medium dark:text-white text-[#0E0E0E]"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
              <div>
                <span className="text-[10px] font-mono dark:text-[#C5A880]/80 text-[#8C7355] uppercase tracking-widest block">
                  Official Email
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#C5A880] transition-colors font-medium dark:text-white text-[#0E0E0E]"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div>
                <span className="text-[10px] font-mono dark:text-[#C5A880]/80 text-[#8C7355] uppercase tracking-widest block">
                  Registered & Operational Office
                </span>
                <p className="font-medium text-[11px] dark:text-[#E8C97E] text-[#8F6B2E]">
                  {CONTACT_INFO.legalEntityName}
                </p>
                <p className="dark:text-[#EAE5D9]/80 text-[#2D2823]/80 text-xs leading-normal mt-0.5">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>
          </div>

          {/* Column 3: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className={columnHeadingClass}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
              <span>NAVIGATION</span>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm dark:text-[#EAE5D9] text-[#2D2823] font-light">
              {navLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="hover:text-[#C5A880] transition-colors inline-block hover:translate-x-1 duration-200"
                  >
                    ✦ {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Payment Gateway (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className={columnHeadingClass}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
              <span>PAYMENT GATEWAY</span>

            </div>

            {/* Cashfree "Pay Now" button */}
            <a
              href={CASHFREE_PAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pay now via Cashfree"
              className="inline-block hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] rounded-[10px]"
            >
              <div className="flex items-center bg-black border border-black rounded-[10px] px-2.5 py-1.5 w-fit cursor-pointer">
                <img src={CASHFREE_LOGO} alt="Cashfree" className="w-[26px] h-[26px] shrink-0" />
                <div className="flex flex-col items-start justify-center ml-2 mr-1">
                  <span className="font-sans text-white text-xs font-semibold leading-tight mb-0.5">
                    Pay Now
                  </span>
                  <span className="font-sans text-white/90 text-[8.5px] leading-none whitespace-nowrap">
                    Powered By Cashfree
                    <img
                      src={CASHFREE_LOGO}
                      alt=""
                      className="w-[11px] h-[11px] inline-block align-middle ml-[3px]"
                    />
                  </span>
                </div>
              </div>
            </a>

            <p className="text-[10px] dark:text-[#EAE5D9]/60 text-[#2D2823]/60 leading-snug">
              🔒 100% Secure Payment
            </p>
          </div>

          {/* Column 5: Heritage Seal (2 cols) */}
          <div className="lg:col-span-2 space-y-4 flex flex-col items-start lg:items-end">
            <div className={columnHeadingClass}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
              <span>ESTATE AUTHENTICITY</span>
            </div>

            <div className="pt-2">
              <EditorialHeritageStamp
                size={115}
                centerText="CHHR"
                text="CHHR HOTELS & RESORTS • PRIVATE ESTATE • "
              />
            </div>
          </div>
        </div>

        {/* Brand Signoff */}
        <div className="relative pt-12 border-t dark:border-[#C5A880]/25 border-[#C5A880]/30 w-full overflow-hidden flex flex-col items-center justify-center text-center select-none space-y-4">
          <div className="inline-flex items-center gap-2 text-[10.5px] sm:text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C5A880] relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] animate-pulse" />
            <span>THANKS FOR VISITING</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] animate-pulse" />
          </div>

          <RoyalOrnamentDivider color="#C5A880" className="opacity-90 relative z-10 my-1" />

          <h2 className="text-[clamp(1.1rem,4.5vw,3.8rem)] font-extrabold uppercase tracking-tight leading-none whitespace-nowrap dark:text-white/95 text-[#0E0E0E]/95 relative z-10">
            COUNTRY HOLIDAYS <span className="text-[#C5A880]">HOTELS & RESORTS.</span>
          </h2>
        </div>

        {/* Copyright & Legal Line */}
        <div className="pt-6 border-t dark:border-[#C5A880]/20 border-[#C5A880]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono dark:text-[#EAE5D9]/60 text-[#2D2823]/60 tracking-wider">
          <div>
            {CONTACT_INFO.legalEntityName} © {new Date().getFullYear()} • All Rights Reserved.
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-[#C5A880] transition-colors">Privacy Policy</Link>
            <span className="text-[#C5A880]/40">•</span>
            <Link to="/terms" className="hover:text-[#C5A880] transition-colors">Terms of Stay</Link>
            <span className="text-[#C5A880]/40">•</span>
            <Link to="/cancellation-policy" className="hover:text-[#C5A880] transition-colors">Cancellation Policy</Link>
            <span className="text-[#C5A880]/40">•</span>
            <Link to="/admin" className="hover:text-[#C5A880] transition-colors">Admin Portal</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}