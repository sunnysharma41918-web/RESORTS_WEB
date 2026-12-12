import React, { useEffect, useRef, useState } from 'react';

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

export default function GoogleLoginButton({ onCredential, disabled = false }) {
  const buttonRef = useRef(null);
  const callbackRef = useRef(onCredential);
  const [error, setError] = useState('');

  // Always call the latest handler without re-creating the button.
  useEffect(() => {
    callbackRef.current = onCredential;
  }, [onCredential]);

  useEffect(() => {
    if (!CLIENT_ID) {
      setError('Google sign-in is not configured.');
      return undefined;
    }

    const render = () => {
      if (!window.google?.accounts?.id || !buttonRef.current) return;
      window.google.accounts.id.initialize({
        client_id: CLIENT_ID,
        callback: ({ credential }) => callbackRef.current(credential),
        ux_mode: 'popup',
      });
      buttonRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: 'outline',
        size: 'large',
        shape: 'rectangular',
        text: 'continue_with',
        logo_alignment: 'center',
        width: Math.min(buttonRef.current.offsetWidth, 400), // Google's maximum
      });
    };

    if (window.google?.accounts?.id) {
      render();
      return undefined;
    }

    let script = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    const fail = () => setError('Google sign-in could not load. Refresh and try again.');
    script.addEventListener('load', render);
    script.addEventListener('error', fail);
    return () => {
      script.removeEventListener('load', render);
      script.removeEventListener('error', fail);
    };
  }, []);

  if (error) {
    return <p className="text-center text-sm text-[#3b2a26]/60">{error}</p>;
  }

  return (
    <div
      ref={buttonRef}
      aria-busy={disabled}
      className={`flex min-h-[44px] w-full justify-center ${disabled ? 'pointer-events-none opacity-60' : ''}`}
    />
  );
}