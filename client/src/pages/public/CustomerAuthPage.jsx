import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Phone, Globe2, CalendarCheck, MessageSquare, LifeBuoy } from 'lucide-react';
import GoogleLoginButton from '../../components/customer/GoogleLoginButton';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { customerService } from '../../services/customerService';

const EMPTY_REGISTER = {
  name: '',
  email: '',
  mobile: '',
  password: '',
  confirmPassword: '',
  country: '',
  termsAccepted: false,
};

const buttonClass =
  'w-full rounded-xl bg-[#3b2a26] px-6 py-3.5 text-sm font-semibold text-[#f6ecd9] transition hover:bg-[#d97736] disabled:cursor-not-allowed disabled:opacity-60';

// Defined outside the page so inputs keep focus while typing.
function Field({ label, icon: Icon, children, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium">{label}</span>
      <span className="mt-1.5 flex items-center gap-3 rounded-xl border border-[#3b2a26]/20 bg-[#f6ecd9]/35 px-4 focus-within:border-[#d97736] focus-within:bg-white">
        <Icon className="h-4 w-4 shrink-0 text-[#d97736]" />
        <input {...props} className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none" />
        {children}
      </span>
    </label>
  );
}

export default function CustomerAuthPage() {
  const navigate = useNavigate();
  const { isAuthenticated, loading, login, register, googleLogin } = useCustomerAuth();
  const [tab, setTab] = useState('login');
  const [forgot, setForgot] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState(EMPTY_REGISTER);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStep, setForgotStep] = useState('email');
  const [otp, setOtp] = useState('');
  const [resetChallenge, setResetChallenge] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(0);

  useEffect(() => {
    if (!loading && isAuthenticated) navigate('/account/dashboard', { replace: true });
  }, [loading, isAuthenticated, navigate]);

  useEffect(() => {
    if (forgotStep !== 'otp' || resendSeconds <= 0) return undefined;
    const timer = window.setInterval(() => {
      setResendSeconds((seconds) => Math.max(0, seconds - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [forgotStep, resendSeconds]);

  // Shared wrapper for every request: clears messages, tracks loading, shows errors.
  const run = async (action, fallback) => {
    setError('');
    setMessage('');
    setSubmitting(true);
    try {
      await action();
    } catch (err) {
      setError(err.response?.data?.message || fallback);
    } finally {
      setSubmitting(false);
    }
  };

  const submit = (action, fallback) => (event) => {
    event.preventDefault();
    run(action, fallback);
  };

  const handleLogin = submit(async () => {
    await login(loginData.email, loginData.password);
    navigate('/account/dashboard');
  }, 'Unable to log in. Please try again.');

  const handleRegister = submit(async () => {
    await register(registerData);
    navigate('/account/dashboard');
  }, 'Unable to create your account.');

  const handleGoogle = (credential) =>
    run(async () => {
      await googleLogin(credential);
      navigate('/account/dashboard');
    }, 'Google authentication failed.');

  const handleForgot = submit(async () => {
    const response = await customerService.sendOtp(forgotEmail);
    setMessage(response.message || 'If the account exists, a reset link has been sent.');
    setForgotStep('otp');
    setResendSeconds(60);
  }, 'Unable to send reset email.');

  const handleVerifyOtp = submit(async () => {
    const response = await customerService.verifyOtp(forgotEmail, otp);
    setResetChallenge(response.resetChallenge);
    setForgotStep('password');
    setMessage(response.message);
  }, 'OTP verification failed.');

  const handleResendOtp = () =>
    run(async () => {
      const response = await customerService.resendOtp(forgotEmail);
      setOtp('');
      setMessage(response.message);
      setResendSeconds(60);
    }, 'Unable to resend OTP.');

  const handleOtpPasswordReset = submit(async () => {
    const response = await customerService.resetPasswordWithOtp(resetChallenge, newPassword, confirmNewPassword);
    setMessage(response.message);
    setTimeout(() => {
      setForgot(false);
      setForgotStep('email');
      setTab('login');
    }, 1400);
  }, 'Unable to reset password.');

  const setReg = (key) => (event) => setRegisterData({ ...registerData, [key]: event.target.value });
  const passwordType = showPassword ? 'text' : 'password';
  const eyeButton = (
    <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#f6ecd9] pb-16 text-[#3b2a26]">
      <header className="rounded-b-[48px] bg-[#3b2a26] px-4 pb-32 pt-28 text-center text-[#f6ecd9]">
        <p className="text-2xl text-[#f08a4b]" style={{ fontFamily: "'Caveat', cursive" }}>
          Your journeys, in one place
        </p>
        <h1 className="mt-2 font-cormorant text-4xl font-semibold sm:text-5xl">Country Holidays</h1>
        <p className="font-cormorant text-xl">Hotels &amp; Resorts</p>
      </header>

      <main className="relative mx-auto -mt-20 max-w-xl px-4">
        <div className="rounded-t-[120px] rounded-b-3xl bg-white px-6 pb-8 pt-12 shadow-[0_24px_70px_rgba(59,42,38,.18)] sm:px-10">
          <h2 className="mb-6 text-center font-cormorant text-3xl font-semibold">
            {forgot
              ? { email: 'Reset your password', otp: 'Verify your email', password: 'Choose a new password' }[forgotStep]
              : tab === 'login' ? 'Sign in to your account' : 'Create your account'}
          </h2>

          {!forgot && (
            <div className="mb-6 grid grid-cols-2 border-b border-[#3b2a26]/15">
              {['login', 'register'].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => { setTab(item); setError(''); }}
                  className={`-mb-px border-b-2 py-3 text-sm font-semibold ${
                    tab === item ? 'border-[#d97736] text-[#3b2a26]' : 'border-transparent text-[#3b2a26]/55'
                  }`}
                >
                  {item === 'login' ? 'Customer login' : 'Create account'}
                </button>
              ))}
            </div>
          )}

          {!forgot && tab === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <Field label="Email address" icon={Mail} type="email" required value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} />
              <Field label="Password" icon={Lock} type={passwordType} required value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}>
                {eyeButton}
              </Field>
              <button type="button" onClick={() => { setForgot(true); setError(''); }} className="ml-auto block text-sm text-[#d97736] underline">
                Forgot password?
              </button>
              <button disabled={submitting} className={buttonClass}>Sign in</button>
            </form>
          )}

          {!forgot && tab === 'register' && (
            <form onSubmit={handleRegister} className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" icon={User} required value={registerData.name} onChange={setReg('name')} />
              <Field label="Mobile number" icon={Phone} type="tel" required value={registerData.mobile} onChange={setReg('mobile')} />
              <Field className="sm:col-span-2" label="Email address" icon={Mail} type="email" required value={registerData.email} onChange={setReg('email')} />
              <Field className="sm:col-span-2" label="Country (optional)" icon={Globe2} value={registerData.country} onChange={setReg('country')} />
              <Field label="Password (8+ characters)" icon={Lock} type={passwordType} required minLength={8} value={registerData.password} onChange={setReg('password')}>
                {eyeButton}
              </Field>
              <Field label="Confirm password" icon={Lock} type={passwordType} required value={registerData.confirmPassword} onChange={setReg('confirmPassword')} />
              <label className="flex items-start gap-2 text-xs leading-relaxed sm:col-span-2">
                <input type="checkbox" required checked={registerData.termsAccepted} className="accent-[#d97736]"
                  onChange={(e) => setRegisterData({ ...registerData, termsAccepted: e.target.checked })} />
                <span>
                  I accept the <Link to="/terms" className="underline">Terms</Link> and{' '}
                  <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.
                </span>
              </label>
              <button disabled={submitting} className={`${buttonClass} sm:col-span-2`}>Create account</button>
            </form>
          )}

          {forgot && forgotStep === 'email' && (
            <form onSubmit={handleForgot} className="space-y-4">
              <Field label="Registered email address" icon={Mail} type="email" required value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)} />
              <button disabled={submitting} className={buttonClass}>Send 6-digit OTP</button>
            </form>
          )}

          {forgot && forgotStep === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <p className="text-center text-sm text-[#3b2a26]/70">
                Enter the 6-digit OTP sent to <strong>{forgotEmail}</strong>. It expires in 5 minutes.
              </p>
              <input type="text" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={otp}
                aria-label="6-digit OTP" placeholder="••••••"
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-full rounded-xl border border-[#3b2a26]/20 bg-[#f6ecd9]/35 py-3 text-center text-2xl tracking-[.45em] outline-none focus:border-[#d97736]" />
              <button disabled={submitting} className={buttonClass}>Verify OTP</button>
              <button type="button" disabled={submitting || resendSeconds > 0} onClick={handleResendOtp}
                className="w-full text-sm underline disabled:no-underline disabled:opacity-60">
                {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : 'Resend OTP'}
              </button>
            </form>
          )}

          {forgot && forgotStep === 'password' && (
            <form onSubmit={handleOtpPasswordReset} className="space-y-4">
              <Field label="New password (8+ characters)" icon={Lock} type={passwordType} required minLength={8} value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}>
                {eyeButton}
              </Field>
              <Field label="Confirm new password" icon={Lock} type={passwordType} required value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)} />
              <button disabled={submitting} className={buttonClass}>Reset password</button>
            </form>
          )}

          {message && <p role="status" className="mt-4 text-sm text-emerald-700">{message}</p>}
          {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}

          {forgot ? (
            <button type="button" className="mt-5 w-full text-sm underline"
              onClick={() => {
                setForgot(false);
                setForgotStep('email');
                setResendSeconds(0);
                setError('');
                setMessage('');
              }}>
              Back to login
            </button>
          ) : (
            <>
              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-[#3b2a26]/15" />
                <span className="text-xs text-[#3b2a26]/50">or</span>
                <span className="h-px flex-1 bg-[#3b2a26]/15" />
              </div>
              <GoogleLoginButton onCredential={handleGoogle} disabled={submitting} />
            </>
          )}
        </div>

        <ul className="mt-8 grid grid-cols-3 gap-3 text-center text-xs">
          {[
            [CalendarCheck, 'Confirmed bookings'],
            [MessageSquare, 'Inquiries and replies'],
            [LifeBuoy, 'Support requests'],
          ].map(([Icon, text]) => (
            <li key={text}>
              <Icon className="mx-auto mb-2 h-5 w-5 text-[#d97736]" />
              {text}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}