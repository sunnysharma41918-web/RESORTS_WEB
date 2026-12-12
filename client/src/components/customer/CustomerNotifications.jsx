import React, { useEffect, useState } from 'react';
import { customerService } from '../../services/customerService';

export default function CustomerNotifications() {
  const [notifications, setNotifications] = useState([]);

  const load = () => {
    customerService.getNotifications().then((response) => setNotifications(response.data || []));
  };
  useEffect(load, []);

  const markRead = async (id) => {
    await customerService.markNotificationRead(id);
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-cormorant text-4xl font-semibold">Notifications</h1>
      <div className="space-y-3">
        {notifications.map((item) => (
          <article
            key={item.id || item._id}
            className={`rounded-2xl p-5 ${item.read ? 'bg-white/70' : 'bg-white shadow-sm'}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm text-[#3b2a26]/65">{item.message}</p>
                <p className="mt-2 text-[10px] uppercase tracking-[.12em] text-[#3b2a26]/45">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
              {!item.read && (
                <button
                  onClick={() => markRead(item.id || item._id)}
                  className="shrink-0 text-xs underline"
                >
                  Mark read
                </button>
              )}
            </div>
          </article>
        ))}
        {notifications.length === 0 && (
          <p className="rounded-2xl bg-white p-6 text-sm text-[#3b2a26]/60">No notifications yet.</p>
        )}
      </div>
    </div>
  );
}
