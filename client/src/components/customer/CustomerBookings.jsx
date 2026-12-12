import React, { useEffect, useState } from 'react';
import { customerService } from '../../services/customerService';

export default function CustomerBookings() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    customerService.getBookings().then((response) => setBookings(response.data || []));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-cormorant text-4xl font-semibold">My Bookings</h1>
      {bookings.length === 0 ? (
        <p className="rounded-2xl bg-white p-6 text-sm text-[#3b2a26]/60">
          No confirmed booking records are currently attached to this account.
        </p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {bookings.map((booking) => (
            <article key={booking.id || booking._id} className="rounded-2xl bg-white p-6">
              <p className="text-xs uppercase tracking-[.15em] text-[#d97736]">
                Booking {booking.id || booking._id}
              </p>
              <h2 className="mt-2 font-cormorant text-3xl font-semibold">{booking.resortName}</h2>
              <p className="mt-1 text-sm text-[#3b2a26]/60">{booking.destination}</p>
              <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                <div><dt className="text-[#3b2a26]/55">Check-in</dt><dd>{booking.checkIn ? new Date(booking.checkIn).toLocaleDateString() : 'TBD'}</dd></div>
                <div><dt className="text-[#3b2a26]/55">Check-out</dt><dd>{booking.checkOut ? new Date(booking.checkOut).toLocaleDateString() : 'TBD'}</dd></div>
                <div><dt className="text-[#3b2a26]/55">Guests</dt><dd>{booking.guests || 'Not specified'}</dd></div>
                <div><dt className="text-[#3b2a26]/55">Payment</dt><dd>{booking.paymentStatus}</dd></div>
              </dl>
              <div className="mt-5 flex gap-2">
                <span className="rounded-full bg-[#f6ecd9] px-3 py-1 text-xs">{booking.status}</span>
              </div>
              {booking.details && <p className="mt-4 text-sm text-[#3b2a26]/65">{booking.details}</p>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
