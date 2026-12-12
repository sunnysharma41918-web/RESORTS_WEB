import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, ArrowUpRight } from 'lucide-react';
import { getWhatsAppBookingUrl } from '../../data/contact';
import BrandLogo from '../common/BrandLogo';

export default function DesktopNavbar({ floatOverHero }) {
  const location = useLocation();

  const navLinks = [
    { name: 'Discover', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Offers & Packages', path: '/offers' },
    { name: 'Banquet', path: '/banquet' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'My Account', path: '/account' },
  ];

  return (
    <div
      className={`hidden lg:flex justify-between w-full px-6 xl:px-8 ${floatOverHero ? 'items-start' : 'items-center py-2.5'
        }`}
    >
      {/* LEFT: Transparent Nav Links Bar */}
      <nav
        aria-label="Primary navigation"
        className={`flex-1 flex items-center gap-1 rounded-xl bg-transparent p-1 ${floatOverHero ? 'mt-5 xl:mt-6' : ''
          }`}
      >
        {navLinks.map((link) => {
          const isActive =
            link.path === '/banquet'
              ? location.pathname.startsWith('/banquet')
              : location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              data-nav-item
              className={`px-3.5 xl:px-4 py-1.5 rounded-full text-[12px] xl:text-[13px] font-sans whitespace-nowrap transition-all duration-200 ${isActive
                ? 'bg-[#d97736] text-[#f6ecd9] font-medium shadow-sm'
                : floatOverHero
                  ? 'text-[#f6ecd9]/90 hover:text-white hover:bg-white/10 font-normal'
                  : 'text-[#3b2a26]/85 hover:text-[#3b2a26] hover:bg-[#3b2a26]/10 font-normal'
                }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>

      {/* CENTER: Proper Round Cream Cutoff Housing Enlarged BrandLogo */}
      <div
        className={`relative shrink-0 flex items-center justify-center transition-all duration-300 ${floatOverHero
          ? 'bg-[#f6ecd9] px-4 pt-3 pb-4 rounded-b-full'
          : 'py-2 px-4'
          }`}
      >
        {/* Left concave corner fillet */}
        {floatOverHero && (
          <svg
            className="absolute -left-5 top-3 sm:top-4 w-5 h-5 text-[#f6ecd9] pointer-events-none"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20 0 L0 0 C11 0 20 9 20 20 Z" />
          </svg>
        )}

        <Link
          to="/"
          className="flex items-center shrink-0 hover:opacity-90 transition-opacity"
        >
          <BrandLogo size="md" animated={true} />
        </Link>

        {/* Right concave corner fillet */}
        {floatOverHero && (
          <svg
            className="absolute -right-5 top-3 sm:top-4 w-5 h-5 text-[#f6ecd9] pointer-events-none"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 0 L20 0 C9 0 0 9 0 20 Z" />
          </svg>
        )}
      </div>

      {/* RIGHT: Simple Book Now Pill with Icons */}
      <div
        className={`flex-1 flex items-center justify-end gap-2 shrink-0 ${floatOverHero ? 'mt-5 xl:mt-6' : ''
          }`}
      >
        <a
          href={getWhatsAppBookingUrl(
            'Hello Country Holidays Hotels & Resorts, I would like to book a stay.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          data-nav-item
          data-magnetic
          className={`group inline-flex items-center gap-2.5 pl-3.5 pr-1.5 py-1.5 rounded-full border-2 border-[#f6c945] text-[12px] xl:text-[13px] font-sans font-semibold whitespace-nowrap transition-all duration-300 hover:bg-[#f6c945] hover:text-[#3b2a26] ${
            floatOverHero
              ? 'bg-[#3b2a26]/40 backdrop-blur-md text-[#f6ecd9]'
              : 'bg-[#fbf5e8] text-[#3b2a26]'
          }`}
        >
          <CalendarCheck className="w-4 h-4 text-[#f6c945] group-hover:text-[#3b2a26] transition-colors shrink-0" />
          <span>Book Now</span>
          <span className="w-7 h-7 rounded-full bg-[#f6c945] text-[#3b2a26] group-hover:bg-[#3b2a26] group-hover:text-[#f6ecd9] flex items-center justify-center transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </a>
      </div>
    </div>
  );
}
