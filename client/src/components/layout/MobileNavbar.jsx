// Mobile top navbar with circular animated hamburger button, flush center logo tab, and quick call pill.
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { CONTACT_INFO } from '../../data/contact';
import BrandLogo from '../common/BrandLogo';

export default function MobileNavbar({ floatOverHero }) {
  const { isMobileMenuOpen, toggleMobileMenu } = useUI();

  return (
    <div
      className={`grid lg:hidden grid-cols-3 w-full px-5 sm:px-6 ${
        floatOverHero ? 'items-start' : 'items-center py-2'
      }`}
    >
      {/* Left: Circular Animated Hamburger Button */}
      <div className={`flex items-center justify-start ${floatOverHero ? 'mt-5' : ''}`}>
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`group relative inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 cursor-pointer active:scale-95 ${
            isMobileMenuOpen
              ? 'bg-[#d97736] border-[#d97736] text-[#f6ecd9] shadow-[0_6px_18px_rgba(217,119,54,0.35)]'
              : floatOverHero
                ? 'bg-[#3b2a26]/55 backdrop-blur-md border-[#f6ecd9]/30 text-[#f6ecd9] hover:bg-[#d97736] hover:border-[#d97736] shadow-[0_6px_18px_rgba(0,0,0,0.22)]'
                : 'bg-[#3b2a26] border-[#3b2a26] text-[#f6ecd9] hover:bg-[#d97736] hover:border-[#d97736] shadow-sm'
          }`}
        >
          <span className="flex flex-col items-center justify-center w-4 h-4 gap-[3.5px]" aria-hidden="true">
            <span
              className={`block h-[1.75px] rounded-full bg-current transition-all duration-300 origin-center ${
                isMobileMenuOpen ? 'w-4 translate-y-[5.25px] rotate-45' : 'w-4'
              }`}
            />
            <span
              className={`block h-[1.75px] rounded-full bg-current transition-all duration-200 ${
                isMobileMenuOpen ? 'w-0 opacity-0' : 'w-2.5 self-start group-hover:w-4'
              }`}
            />
            <span
              className={`block h-[1.75px] rounded-full bg-current transition-all duration-300 origin-center ${
                isMobileMenuOpen ? 'w-4 -translate-y-[5.25px] -rotate-45' : 'w-3.5 self-start group-hover:w-4'
              }`}
            />
          </span>
        </button>
      </div>

      {/* Center: Proper Round Cream Cutoff BrandLogo */}
      <div className="flex items-center justify-center">
        <Link
          to="/"
          className={`flex items-center justify-center transition-all duration-300 ${
            floatOverHero ? 'bg-[#f6ecd9] px-3.5 pt-2 pb-3 rounded-b-full' : 'py-0.5'
          }`}
        >
          <BrandLogo size="sm" animated={true} />
        </Link>
      </div>

      {/* Right: Quick Phone Call Pill */}
      <div className={`flex items-center justify-end gap-2 ${floatOverHero ? 'mt-5' : ''}`}>
        <a
          href={`tel:${CONTACT_INFO.phoneRaw}`}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95 ${
            floatOverHero
              ? 'bg-[#d97736] text-[#f6ecd9] border border-[#f6ecd9]/25 hover:bg-[#f6c945] hover:text-[#3b2a26] shadow-[0_6px_18px_rgba(0,0,0,0.22)]'
              : 'bg-[#d97736] text-[#f6ecd9] hover:bg-[#3b2a26] shadow-sm'
          }`}
          aria-label="Call Concierge"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
