import React, { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { customerService } from '../../services/customerService';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

export default function CustomerProfile() {
  const { refresh } = useCustomerAuth();
  const [profile, setProfile] = useState(null);
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [visiblePasswords, setVisiblePasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  useEffect(() => {
    customerService.getProfile().then((response) => setProfile(response.customer));
  }, []);

  const saveProfile = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await customerService.updateProfile({
        name: profile.name,
        mobile: profile.mobile,
        country: profile.country,
        address: profile.address,
        profilePicture: profile.profilePicture,
      });
      setProfile(response.customer);
      await refresh();
      setMessage('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update profile.');
    }
  };

  const changePassword = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await customerService.changePassword(passwords);
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setMessage(response.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to change password.');
    }
  };

  if (!profile) {
    return <p className="text-sm">Loading profile...</p>;
  }

  const inputClass =
    'w-full rounded-xl border border-[#3b2a26]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#d97736]';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-cormorant text-4xl font-semibold">My Profile</h1>
        <p className="mt-2 text-sm text-[#3b2a26]/65">
          Profile completion: {profile.profileCompletion || 0}%
        </p>
      </div>
      {message && <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>}
      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <form onSubmit={saveProfile} className="grid gap-5 rounded-2xl bg-white p-6 lg:grid-cols-2">
        {[
          ['name', 'Full name'],
          ['mobile', 'Mobile number'],
          ['country', 'Country'],
          ['profilePicture', 'Profile picture URL'],
        ].map(([key, label]) => (
          <label key={key} className="text-xs font-semibold uppercase tracking-[.12em]">
            {label}
            <input
              value={profile[key] || ''}
              onChange={(event) => setProfile({ ...profile, [key]: event.target.value })}
              className={`${inputClass} mt-2`}
            />
          </label>
        ))}
        <label className="text-xs font-semibold uppercase tracking-[.12em] lg:col-span-2">
          Address
          <textarea
            rows={3}
            value={profile.address || ''}
            onChange={(event) => setProfile({ ...profile, address: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
        <button className="w-fit rounded-full bg-[#3b2a26] px-6 py-3 text-xs font-semibold uppercase tracking-[.18em] text-[#f6ecd9]">
          Save profile
        </button>
      </form>

      <form onSubmit={changePassword} className="grid gap-4 rounded-2xl bg-white p-6 lg:grid-cols-3">
        <h2 className="font-cormorant text-2xl font-semibold lg:col-span-3">Change password</h2>
        {[
          ['currentPassword', 'Current password'],
          ['newPassword', 'New password'],
          ['confirmPassword', 'Confirm new password'],
        ].map(([key, label]) => (
          <label key={key} className="text-xs font-semibold uppercase tracking-[.12em]">
            {label}
            <div className="relative mt-2">
              <input
                type={visiblePasswords[key] ? 'text' : 'password'}
                value={passwords[key]}
                onChange={(event) => setPasswords({ ...passwords, [key]: event.target.value })}
                className={`${inputClass} pr-12`}
              />
              <button
                type="button"
                onClick={() =>
                  setVisiblePasswords((current) => ({
                    ...current,
                    [key]: !current[key],
                  }))
                }
                aria-label={`${visiblePasswords[key] ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3b2a26]/55 hover:text-[#3b2a26]"
              >
                {visiblePasswords[key] ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </label>
        ))}
        <button className="w-fit rounded-full bg-[#d97736] px-6 py-3 text-xs font-semibold uppercase tracking-[.18em] text-white">
          Update password
        </button>
      </form>
    </div>
  );
}
