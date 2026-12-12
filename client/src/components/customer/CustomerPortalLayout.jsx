import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  MessageSquare,
  CalendarCheck,
  Bell,
  LifeBuoy,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

const links = [
  { label: 'Overview', to: '/account/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Profile', to: '/account/dashboard/profile', icon: User },
  { label: 'My Inquiries', to: '/account/dashboard/inquiries', icon: MessageSquare },
  { label: 'My Bookings', to: '/account/dashboard/bookings', icon: CalendarCheck },
  { label: 'Notifications', to: '/account/dashboard/notifications', icon: Bell },
  { label: 'Support', to: '/account/dashboard/support', icon: LifeBuoy },
];

export default function CustomerPortalLayout() {
  const { customer, logout } = useCustomerAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the menu whenever the page changes.
  useEffect(() => setOpen(false), [pathname]);

  // While the menu is open: lock page scroll, close on Escape or desktop width.
  useEffect(() => {
    if (!open) return undefined;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = () => setOpen(false);
    const onKey = (event) => event.key === 'Escape' && close();
    const onResize = (event) => event.matches && close();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  const handleLogout = async () => {
    await logout();
    navigate('/account', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#f6ecd9] text-[#3b2a26] lg:flex">
      {/* Dark backdrop behind the mobile menu: tap to close */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[55] bg-black/50 transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        className={`fixed left-0 top-0 z-[60] flex h-[100dvh] w-72 max-w-[85vw] shrink-0 flex-col bg-[#3b2a26] p-6 text-[#f6ecd9] transition-all duration-300 lg:visible lg:sticky lg:translate-x-0 ${
          open ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[.22em] text-[#f6c945]">My Account</p>
            <p className="mt-2 font-cormorant text-3xl font-semibold leading-tight">
              Country Holidays
              <span className="block text-lg font-medium">Hotels &amp; Resorts</span>
            </p>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 -mt-2 p-2 lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-8 min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain">
          {links.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  isActive ? 'bg-[#f6c945] text-[#3b2a26]' : 'text-[#f6ecd9]/75 hover:bg-white/10'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="mt-4 flex shrink-0 items-center gap-3 rounded-xl border border-[#f6ecd9]/20 px-4 py-3 text-sm text-[#f6ecd9]/80"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#3b2a26]/10 bg-[#f6ecd9]/95 px-4 py-3 sm:px-5 backdrop-blur lg:px-8">
          <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="-ml-2 p-2 lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#3b2a26]/55">Signed in as</p>
            <p className="truncate text-sm font-semibold">{customer?.name}</p>
          </div>
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#d97736] text-center text-sm font-bold leading-10 text-white">
            {customer?.profilePicture ? (
              <img src={customer.profilePicture} alt="" className="h-full w-full object-cover" />
            ) : (
              customer?.name?.charAt(0)?.toUpperCase()
            )}
          </div>
        </header>
        <main className="p-4 sm:p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}