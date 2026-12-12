import React, { useEffect, useState } from 'react';
import { customerService } from '../../services/customerService';

const labels = {
  submitted: 'Submitted',
  'under-review': 'Under Review',
  contacted: 'Contacted',
  'quotation-sent': 'Quotation Sent',
  confirmed: 'Confirmed',
  closed: 'Closed',
  new: 'Submitted',
  'in-progress': 'Under Review',
  resolved: 'Closed',
};

export default function CustomerInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    customerService.getInquiries().then((response) => setInquiries(response.data || []));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-cormorant text-4xl font-semibold">My Inquiries</h1>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-3">
          {inquiries.map((item) => (
            <button
              key={item.id || item._id}
              onClick={() => setSelected(item)}
              className="w-full rounded-2xl bg-white p-5 text-left shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{item.property || item.destination}</p>
                <span className="rounded-full bg-[#f6ecd9] px-3 py-1 text-[10px] uppercase tracking-[.12em]">
                  {labels[item.status] || item.status}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#3b2a26]/60">
                {item.inquiryType || 'Stay Inquiry'} • {item.eventDate || 'Flexible dates'}
              </p>
            </button>
          ))}
          {inquiries.length === 0 && (
            <p className="rounded-2xl bg-white p-6 text-sm text-[#3b2a26]/60">
              No inquiries have been submitted from this account.
            </p>
          )}
        </div>
        {selected && (
          <section className="rounded-2xl bg-white p-6">
            <p className="text-xs uppercase tracking-[.15em] text-[#d97736]">
              Inquiry {selected.id || selected._id}
            </p>
            <h2 className="mt-2 font-cormorant text-3xl font-semibold">
              {selected.property || selected.destination}
            </h2>
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              <div><dt className="text-[#3b2a26]/55">Status</dt><dd>{labels[selected.status] || selected.status}</dd></div>
              <div><dt className="text-[#3b2a26]/55">Travel date</dt><dd>{selected.eventDate || 'Flexible'}</dd></div>
              <div><dt className="text-[#3b2a26]/55">Guests</dt><dd>{selected.guestCount || selected.travellers || 'Not specified'}</dd></div>
              <div><dt className="text-[#3b2a26]/55">Submitted</dt><dd>{new Date(selected.createdAt).toLocaleDateString()}</dd></div>
            </dl>
            <div className="mt-6 rounded-xl bg-[#f6ecd9]/60 p-4">
              <p className="text-xs uppercase tracking-[.12em] text-[#3b2a26]/55">Additional details</p>
              <p className="mt-2 text-sm">{selected.message || 'No additional details.'}</p>
            </div>
            {selected.customerResponse && (
              <div className="mt-4 rounded-xl bg-emerald-50 p-4">
                <p className="text-xs uppercase tracking-[.12em] text-emerald-700">Concierge response</p>
                <p className="mt-2 text-sm">{selected.customerResponse}</p>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
