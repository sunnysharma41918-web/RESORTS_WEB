import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, MessagesSquare, CalendarCheck, CheckCircle2, Bell } from 'lucide-react';
import { customerService } from '../../services/customerService';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function CustomerOverview() {
  const { customer } = useCustomerAuth();
  const [inquiries, setInquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([
      customerService.getInquiries(),
      customerService.getBookings(),
      customerService.getNotifications(),
    ])
      .then(([inquiryResponse, bookingResponse, notificationResponse]) => {
        setInquiries(inquiryResponse.data || []);
        setBookings(bookingResponse.data || []);
        setNotifications(notificationResponse.data || []);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const activeInquiries = inquiries.filter(
    (item) => !['closed', 'confirmed', 'resolved'].includes(item.status)
  ).length;
  const upcoming = bookings
    .filter((item) => item.status === 'confirmed' && item.checkIn && new Date(item.checkIn) >= new Date())
    .sort((a, b) => new Date(a.checkIn) - new Date(b.checkIn));
  const nextStay = upcoming[0];
  const completedBookings = bookings.filter((item) => item.status === 'completed').length;
  const completion = customer?.profileCompletion || 0;

  const stats = [
    { label: 'Total inquiries', value: inquiries.length, icon: MessageSquare },
    { label: 'Active inquiries', value: activeInquiries, icon: MessagesSquare },
    { label: 'Upcoming bookings', value: upcoming.length, icon: CalendarCheck },
    { label: 'Completed bookings', value: completedBookings, icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-6 text-[#3b2a26]">
      {/* Header banner */}
      <header className="overflow-hidden rounded-3xl bg-[#3b2a26] text-[#f6ecd9]">
        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="min-w-0">
            <p className="text-sm text-[#d97736]">Welcome back</p>
            <h1 className="mt-1 break-words font-cormorant text-4xl font-semibold sm:text-5xl">
              {customer?.name}
            </h1>
            <div className="mt-6 max-w-sm">
              <div className="flex justify-between text-sm">
                <span>Profile completion</span>
                <span>{completion}%</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[#f6ecd9]/20">
                <div className="h-full rounded-full bg-[#d97736]" style={{ width: `${Math.min(completion, 100)}%` }} />
              </div>
            </div>
          </div>

          {/* Next stay, styled as an arched doorway */}
          <div className="rounded-t-full rounded-b-2xl bg-[#f6ecd9] px-8 pb-6 pt-12 text-center text-[#3b2a26] md:w-64">
            <CalendarCheck className="mx-auto h-5 w-5 text-[#d97736]" />
            <p className="mt-3 text-sm text-[#3b2a26]/65">Your next stay</p>
            <p className="mt-1 font-cormorant text-2xl font-semibold">
              {loading ? '—' : nextStay ? nextStay.property || nextStay.destination || 'Confirmed booking' : 'Nothing booked yet'}
            </p>
            {nextStay && <p className="mt-1 text-sm">Check-in {formatDate(nextStay.checkIn)}</p>}
          </div>
        </div>
      </header>

      {error && (
        <p role="alert" className="rounded-xl border border-[#d97736] bg-white p-4 text-sm">
          We couldn’t load your dashboard. Refresh the page to try again.
        </p>
      )}

      {/* Single stats strip */}
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#3b2a26]/10 shadow-sm lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center gap-4 bg-white p-5">
            <span className="rounded-full bg-[#f6ecd9] p-3">
              <Icon className="h-5 w-5 text-[#d97736]" />
            </span>
            <div className="flex flex-col-reverse">
              <dt className="text-xs text-[#3b2a26]/60">{label}</dt>
              <dd className="font-cormorant text-3xl font-semibold">{loading || error ? '—' : value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Inquiries as a list */}
        <section className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-cormorant text-2xl font-semibold">Recent inquiries</h2>
            <Link to="/account/dashboard/inquiries" className="text-sm text-[#d97736] underline">View all</Link>
          </div>
          <ul className="mt-4 divide-y divide-[#3b2a26]/10">
            {inquiries.slice(0, 4).map((item) => (
              <li key={item.id || item._id} className="flex items-center justify-between gap-4 py-4">
                <p className="min-w-0 truncate text-sm font-semibold">{item.property || item.destination}</p>
                <span className="shrink-0 rounded-full bg-[#f6ecd9] px-3 py-1 text-xs capitalize">{item.status}</span>
              </li>
            ))}
          </ul>
          {!loading && !error && inquiries.length === 0 && (
            <p className="text-sm text-[#3b2a26]/60">No inquiries submitted yet.</p>
          )}
        </section>

        {/* Activity as a timeline */}
        <section className="rounded-2xl bg-[#f6ecd9] p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-cormorant text-2xl font-semibold">Recent activity</h2>
            <Bell className="h-5 w-5 text-[#d97736]" />
          </div>
          <ol className="ml-1.5 mt-5 border-l border-[#d97736]/40">
            {notifications.slice(0, 4).map((item) => (
              <li key={item.id || item._id} className="relative pb-5 pl-5 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#d97736]" />
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-xs text-[#3b2a26]/70">{item.message}</p>
              </li>
            ))}
          </ol>
          {!loading && !error && notifications.length === 0 && (
            <p className="text-sm text-[#3b2a26]/60">No recent account activity.</p>
          )}
        </section>
      </div>
    </div>
  );
}