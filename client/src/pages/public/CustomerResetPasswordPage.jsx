import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { customerService } from '../../services/customerService';

export default function CustomerResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      const response = await customerService.resetPassword(token, password, confirmPassword);
      setMessage(response.message);
      setTimeout(() => navigate('/account'), 1800);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to reset password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f6ecd9] px-4 pb-16 pt-28 text-[#3b2a26]">
      <form onSubmit={handleSubmit} className="mx-auto max-w-md rounded-[28px] bg-[#fbf5e8] p-8 shadow-xl">
        <h1 className="font-cormorant text-4xl font-semibold">Choose a new password</h1>
        <p className="mt-2 text-sm text-[#3b2a26]/65">Your reset link expires after 30 minutes.</p>
        <input
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="New password"
          className="mt-6 w-full rounded-xl border border-[#3b2a26]/20 bg-white px-4 py-3"
        />
        <input
          type="password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Confirm new password"
          className="mt-3 w-full rounded-xl border border-[#3b2a26]/20 bg-white px-4 py-3"
        />
        {error && <p className="mt-4 text-sm text-red-700">{error}</p>}
        {message && <p className="mt-4 text-sm text-emerald-700">{message}</p>}
        <button className="mt-6 w-full rounded-full bg-[#3b2a26] px-6 py-3 text-xs font-semibold uppercase tracking-[.18em] text-[#f6ecd9]">
          Reset password
        </button>
      </form>
    </div>
  );
}
