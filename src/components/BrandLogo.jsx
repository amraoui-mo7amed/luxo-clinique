import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <path
          d="M19 4L32 19L19 34L6 19L19 4Z"
          stroke="#E2B49A"
          strokeWidth="1.4"
        />
        <circle cx="19" cy="19" r="4" fill="#E2B49A" />
      </svg>
      <div className="leading-none">
        <span className="font-display italic text-2xl text-[#F6EFEA] block">
          Luxo Clinique
        </span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#E2B49A]">
          Constantine
        </span>
      </div>
    </div>
  );
}
