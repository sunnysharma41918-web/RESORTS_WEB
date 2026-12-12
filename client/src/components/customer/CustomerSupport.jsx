import React, { useEffect, useState } from 'react';
import { customerService } from '../../services/customerService';

export default function CustomerSupport() {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ subject: '', category: 'general', message: '' });
  const [message, setMessage] = useState('');

  const load = () => {
    customerService.getSupportTickets().then((response) => setTickets(response.data || []));
  };
  useEffect(load, []);

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    await customerService.createSupportTicket(form);
    setForm({ subject: '', category: 'general', message: '' });
    setMessage('Support request submitted.');
    load();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
      <form onSubmit={submit} className="rounded-2xl bg-white p-6">
        <h1 className="font-cormorant text-4xl font-semibold">Customer Support</h1>
        <label className="mt-6 block text-xs font-semibold uppercase tracking-[.12em]">
          Subject
          <input
            required
            value={form.subject}
            onChange={(event) => setForm({ ...form, subject: event.target.value })}
            className="mt-2 w-full rounded-xl border border-[#3b2a26]/15 px-4 py-3"
          />
        </label>
        <label className="mt-4 block text-xs font-semibold uppercase tracking-[.12em]">
          Category
          <select
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
            className="mt-2 w-full rounded-xl border border-[#3b2a26]/15 px-4 py-3"
          >
            <option value="general">General</option>
            <option value="booking">Booking</option>
            <option value="payment">Payment</option>
            <option value="inquiry">Inquiry</option>
            <option value="technical">Technical</option>
          </select>
        </label>
        <label className="mt-4 block text-xs font-semibold uppercase tracking-[.12em]">
          Message
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
            className="mt-2 w-full rounded-xl border border-[#3b2a26]/15 px-4 py-3"
          />
        </label>
        {message && <p className="mt-4 text-sm text-emerald-700">{message}</p>}
        <button className="mt-5 rounded-full bg-[#3b2a26] px-6 py-3 text-xs font-semibold uppercase tracking-[.18em] text-[#f6ecd9]">
          Submit request
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="font-cormorant text-3xl font-semibold">Request history</h2>
        {tickets.map((ticket) => (
          <article key={ticket.id || ticket._id} className="rounded-2xl bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold">{ticket.subject}</h3>
              <span className="rounded-full bg-[#f6ecd9] px-3 py-1 text-[10px] uppercase">
                {ticket.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#3b2a26]/65">{ticket.message}</p>
            {ticket.adminResponse && (
              <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm">{ticket.adminResponse}</p>
            )}
          </article>
        ))}
        {tickets.length === 0 && (
          <p className="rounded-2xl bg-white p-6 text-sm text-[#3b2a26]/60">No support requests yet.</p>
        )}
      </section>
    </div>
  );
}
