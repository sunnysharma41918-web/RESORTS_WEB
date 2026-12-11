// Route transition curtain wipe (~0.6s) with ScrollTrigger refresh and reduced-motion support.
import React, { useRef } from 'react';
import { usePageTransition } from '../../hooks/usePageTransition';

export default function PageTransition({ children }) {
  const curtainRef = useRef(null);
  const { pageRef } = usePageTransition(curtainRef);

  return (
    <div className="relative w-full min-h-screen">
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="fixed inset-0 z-[70] pointer-events-none bg-[#3b2a26] -translate-y-full opacity-0"
      />
      <div ref={pageRef} className="w-full min-h-screen">
        {children}
      </div>
    </div>
  );
}
