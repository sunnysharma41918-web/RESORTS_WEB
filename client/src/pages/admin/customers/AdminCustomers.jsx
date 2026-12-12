import React, { useEffect, useMemo, useState } from 'react';
import { Search, UserRound, CalendarCheck, MessageSquare, LifeBuoy, Activity } from 'lucide-react';
import { adminCustomerService } from '../../../services/adminCustomerService';

const TABS = [
  { id: 'profile', label: 'Profile', icon: UserRound },
  { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { id: 'support', label: 'Support', icon: LifeBuoy },
  { id: 'activity', label: 'Activity', icon: Activity },
];

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState('profile');
  const [search, setSearch] = useState('');
  const [inquiries, setInquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [support, setSupport] = useState([]);
  const [activity, setActivity] = useState([]);
  const [response, setResponse] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [bookingForm, setBookingForm] = useState({
    resortName: '',
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    status: 'pending',
    paymentStatus: 'not-applicable',
    details: '',
  });
  const [message, setMessage] = useState('');

  const loadCustomers = async () => {
    const result = await adminCustomerService.getCustomers(search);
    setCustomers(result.data || []);
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const selectedCustomer = useMemo(
    () => customers.find((item) => (item.id || item._id) === selectedId),
    [customers, selectedId]
  );

  const loadCustomer = async (id) => {
    setSelectedId(id);
    const [customerResult, inquiryResult, bookingResult, supportResult, activityResult] =
      await Promise.all([
        adminCustomerService.getCustomer(id),
        adminCustomerService.getInquiries(id),
        adminCustomerService.getBookings(id),
        adminCustomerService.getSupport(id),
        adminCustomerService.getActivity(id),
      ]);
    setSelected(customerResult.data);
    setInquiries(inquiryResult.data || []);
    setBookings(bookingResult.data || []);
    setSupport(supportResult.data || []);
    setActivity(activityResult.data || []);
  };

  const updateInquiry = async (inquiryId, status) => {
    await adminCustomerService.updateInquiry(inquiryId, {
      status,
      customerResponse: response,
      adminNotes,
    });
    setMessage('Inquiry updated.');
    await loadCustomer(selectedId);
  };

  const createBooking = async (event) => {
    event.preventDefault();
    await adminCustomerService.createBooking({
      ...bookingForm,
      customer: selectedId,
    });
    setMessage('Booking record created.');
    setBookingForm({
      resortName: '',
      destination: '',
      checkIn: '',
      checkOut: '',
      guests: '',
      status: 'pending',
      paymentStatus: 'not-applicable',
      details: '',
    });
    await loadCustomer(selectedId);
  };

  const updateBooking = async (bookingId, status) => {
    await adminCustomerService.updateBooking(bookingId, { status });
    setMessage('Booking updated.');
    await loadCustomer(selectedId);
  };

  const updateSupport = async (ticketId, status, adminResponse) => {
    await adminCustomerService.updateSupport(ticketId, { status, adminResponse });
    setMessage('Support ticket updated.');
    await loadCustomer(selectedId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827]">Customer Management</h1>
        <p className="mt-1 text-sm text-gray-500">
          Search customers and manage their inquiries, bookings, support, and account activity.
        </p>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && loadCustomers()}
            placeholder="Search name, email, or mobile..."
            className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm"
          />
        </div>
        <button onClick={loadCustomers} className="rounded-xl bg-[#134E39] px-5 text-sm font-semibold text-white">
          Search
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-2 rounded-2xl bg-white p-4">
          {customers.map((customer) => {
            const id = customer.id || customer._id;
            return (
              <button
                key={id}
                onClick={() => loadCustomer(id)}
                className={`w-full rounded-xl p-4 text-left ${
                  selectedId === id ? 'bg-[#EBF5EE]' : 'hover:bg-gray-50'
                }`}
              >
                <p className="text-sm font-bold">{customer.name}</p>
                <p className="mt-1 text-xs text-gray-500">{customer.email}</p>
                <p className="mt-1 text-xs text-gray-400">{customer.mobile || 'No mobile'}</p>
              </button>
            );
          })}
          {customers.length === 0 && <p className="p-4 text-sm text-gray-500">No customers found.</p>}
        </div>

        <div className="rounded-2xl bg-white p-5">
          {!selected ? (
            <p className="p-8 text-center text-sm text-gray-500">Select a customer to view account details.</p>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-5">
                <div>
                  <h2 className="text-xl font-bold">{selected.name}</h2>
                  <p className="text-sm text-gray-500">{selected.email}</p>
                  <p className="text-xs text-gray-400">{selected.mobile || 'No mobile'}</p>
                </div>
                <span className="rounded-full bg-[#EBF5EE] px-3 py-1 text-xs font-semibold text-[#134E39]">
                  {selected.profileCompletion}% profile complete
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                      tab === id ? 'bg-[#134E39] text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                ))}
              </div>

              {message && <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>}

              {tab === 'profile' && (
                <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                  <div><dt className="text-gray-500">Country</dt><dd>{selected.country || 'Not provided'}</dd></div>
                  <div><dt className="text-gray-500">Address</dt><dd>{selected.address || 'Not provided'}</dd></div>
                  <div><dt className="text-gray-500">Auth provider</dt><dd>{selected.authProvider}</dd></div>
                  <div><dt className="text-gray-500">Email verified</dt><dd>{selected.emailVerified ? 'Yes' : 'No'}</dd></div>
                </dl>
              )}

              {tab === 'inquiries' && (
                <div className="mt-6 space-y-4">
                  {inquiries.map((inquiry) => (
                    <div key={inquiry.id || inquiry._id} className="rounded-xl border border-gray-200 p-4">
                      <p className="font-semibold">{inquiry.property || inquiry.destination}</p>
                      <p className="mt-1 text-xs text-gray-500">{inquiry.message}</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <select
                          defaultValue={inquiry.status}
                          onChange={(event) => updateInquiry(inquiry.id || inquiry._id, event.target.value)}
                          className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
                        >
                          <option value="submitted">Submitted</option>
                          <option value="under-review">Under Review</option>
                          <option value="contacted">Contacted</option>
                          <option value="quotation-sent">Quotation Sent</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="closed">Closed</option>
                        </select>
                        <input
                          value={response}
                          onChange={(event) => setResponse(event.target.value)}
                          placeholder="Customer-visible response"
                          className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
                        />
                        <textarea
                          value={adminNotes}
                          onChange={(event) => setAdminNotes(event.target.value)}
                          placeholder="Internal admin notes"
                          className="rounded-xl border border-gray-200 px-3 py-2 text-sm sm:col-span-2"
                        />
                      </div>
                    </div>
                  ))}
                  {inquiries.length === 0 && <p className="text-sm text-gray-500">No inquiries.</p>}
                </div>
              )}

              {tab === 'bookings' && (
                <div className="mt-6 space-y-6">
                  <form onSubmit={createBooking} className="grid gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
                    <input required value={bookingForm.resortName} onChange={(event) => setBookingForm({ ...bookingForm, resortName: event.target.value })} placeholder="Resort name" className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
                    <input value={bookingForm.destination} onChange={(event) => setBookingForm({ ...bookingForm, destination: event.target.value })} placeholder="Destination" className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
                    <input type="date" value={bookingForm.checkIn} onChange={(event) => setBookingForm({ ...bookingForm, checkIn: event.target.value })} className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
                    <input type="date" value={bookingForm.checkOut} onChange={(event) => setBookingForm({ ...bookingForm, checkOut: event.target.value })} className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
                    <select value={bookingForm.status} onChange={(event) => setBookingForm({ ...bookingForm, status: event.target.value })} className="rounded-xl border border-gray-200 px-3 py-2 text-sm">
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="completed">Completed</option>
                    </select>
                    <select value={bookingForm.paymentStatus} onChange={(event) => setBookingForm({ ...bookingForm, paymentStatus: event.target.value })} className="rounded-xl border border-gray-200 px-3 py-2 text-sm">
                      <option value="not-applicable">Not applicable</option>
                      <option value="unpaid">Unpaid</option>
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="refunded">Refunded</option>
                    </select>
                    <button className="rounded-xl bg-[#134E39] px-4 py-2 text-sm font-semibold text-white sm:col-span-2">Create booking record</button>
                  </form>
                  {bookings.map((booking) => (
                    <div key={booking.id || booking._id} className="rounded-xl border border-gray-200 p-4">
                      <p className="font-semibold">{booking.resortName}</p>
                      <select defaultValue={booking.status} onChange={(event) => updateBooking(booking.id || booking._id, event.target.value)} className="mt-3 rounded-xl border border-gray-200 px-3 py-2 text-sm">
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'support' && (
                <div className="mt-6 space-y-4">
                  {support.map((ticket) => (
                    <div key={ticket.id || ticket._id} className="rounded-xl border border-gray-200 p-4">
                      <p className="font-semibold">{ticket.subject}</p>
                      <p className="mt-1 text-sm text-gray-500">{ticket.message}</p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <select defaultValue={ticket.status} onChange={(event) => updateSupport(ticket.id || ticket._id, event.target.value, ticket.adminResponse || '')} className="rounded-xl border border-gray-200 px-3 py-2 text-sm">
                          <option value="open">Open</option>
                          <option value="in-progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                          <option value="closed">Closed</option>
                        </select>
                        <input defaultValue={ticket.adminResponse || ''} onBlur={(event) => updateSupport(ticket.id || ticket._id, ticket.status, event.target.value)} placeholder="Customer-visible response" className="rounded-xl border border-gray-200 px-3 py-2 text-sm" />
                      </div>
                    </div>
                  ))}
                  {support.length === 0 && <p className="text-sm text-gray-500">No support requests.</p>}
                </div>
              )}

              {tab === 'activity' && (
                <div className="mt-6 space-y-3">
                  {activity.map((item) => (
                    <div key={item._id || item.id} className="rounded-xl bg-gray-50 p-4">
                      <p className="text-sm font-semibold">{item.description}</p>
                      <p className="mt-1 text-xs text-gray-500">{new Date(item.createdAt).toLocaleString()}</p>
                    </div>
                  ))}
                  {activity.length === 0 && <p className="text-sm text-gray-500">No account activity.</p>}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
