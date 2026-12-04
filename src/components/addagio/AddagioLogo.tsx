import React from 'react';

/** Addagio's own mark (peak + wave), ported from addagio.io so the partner card reads as their brand, not ours. */
export function AddagioLogo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M 8 36 L 20 4 L 32 36" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 12 24 C 15 20, 18 28, 20 24 C 22 20, 25 28, 28 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
