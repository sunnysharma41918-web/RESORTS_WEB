// Mobile-only navigation drawer (lg:hidden) styled in the Havanza espresso, cream, terracotta, and gold palette.
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Phone, MessageSquare, ArrowUpRight, CalendarCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT_INFO, getWhatsAppBookingUrl } from '../../data/contact';
import { useUI } from '../../context/UIContext';
import { cn } from '../../utils/cn';
import EditorialHeritageStamp from '../common/EditorialHeritageStamp';

const mobileNavLinks = [
  { number: '01', name: 'Discover', path: '/' },
  { number: '02', name: 'About Us', path: '/about' },
  { number: '03', name: 'Offers & Packages', path: '/offers' },
  { number: '04', name: 'Banquet', path: '/banquet' },
  { number: '05', name: 'Gallery', path: '/gallery' },
  { number: '06', name: 'Contact', path: '/contact' },
  { number: '07', name: 'My Account', path: '/account' },
];

export default function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu } = useUI();

  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-40 lg:hidden bg-[#3b2a26] text-[#f6ecd9] flex flex-col justify-between pt-28 pb-7 px-6 sm:px-8 overflow-y-auto overflow-x-hidden font-sans select-none"
        >
          {/* Navigation Links */}
          <div className="space-y-5 z-10 my-auto py-2">
            <div className="flex items-end justify-between border-b border-[#f6ecd9]/15 pb-3">
              <div>
                <p
                  className="text-2xl text-[#f08a4b] leading-none"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  Explore sanctuaries
                </p>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] font-semibold text-[#f6ecd9]/60">
                  Directory Navigation
                </span>
              </div>
              <EditorialHeritageStamp size={44} centerText="CHHR" text="CHHR HOTELS & RESORTS • " />
            </div>

            <nav className="flex flex-col" aria-label="Mobile navigation">
              {mobileNavLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center justify-between py-3 border-b border-[#f6ecd9]/12 transition-all duration-200',
                      isActive ? 'text-[#f6c945] pl-2' : 'text-[#f6ecd9] hover:text-[#f08a4b] hover:pl-2'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={cn(
                            'text-xs font-semibold tracking-widest',
                            isActive ? 'text-[#f6c945]' : 'text-[#f08a4b]/80'
                          )}
                        >
                          {link.number}
                        </span>
                        <span className="font-cormorant font-semibold text-2xl sm:text-3xl leading-none tracking-wide">
                          {link.name}
                        </span>
                      </div>
                      <span
                        className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200',
                          isActive
                            ? 'bg-[#f6c945] text-[#3b2a26]'
                            : 'bg-[#f6ecd9]/10 text-[#f6ecd9]/70 group-hover:bg-[#f08a4b] group-hover:text-[#3b2a26]'
                        )}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Primary Book Your Stay Pill */}
            <div className="pt-2">
              <a
                href={getWhatsAppBookingUrl('Hello Country Holidays Hotels & Resorts, I would like to book a stay.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                className="w-full py-2.5 pl-5 pr-2.5 rounded-full bg-[#f6c945] hover:bg-[#f6ecd9] text-[#3b2a26] font-semibold text-xs uppercase tracking-[0.18em] transition-colors duration-300 shadow-[0_12px_28px_rgba(0,0,0,0.28)] flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2.5">
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Your Stay</span>
                </span>
                <span className="w-9 h-9 rounded-full bg-[#3b2a26] text-[#f6ecd9] flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Direct Concierge Footer */}
          <div className="pt-4 border-t border-[#f6ecd9]/15 flex flex-col gap-3 z-10">
            <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#f6ecd9]/55">
              24/7 Direct Concierge
            </span>

            <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#f6ecd9]/10 border border-[#f6ecd9]/20 text-[#f6ecd9] hover:bg-[#d97736] hover:border-[#d97736] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#f6c945]" />
                <span>Direct Call</span>
              </a>

              <a
                href={getWhatsAppBookingUrl('Hello Country Holidays Concierge, I need assistance.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#f6ecd9]/10 border border-[#f6ecd9]/20 text-[#f6ecd9] hover:bg-[#d97736] hover:border-[#d97736] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#b9e36a]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
