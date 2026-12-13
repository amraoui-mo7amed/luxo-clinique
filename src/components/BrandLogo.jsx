import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/logo.jpg"
        alt="Luxo Clinique — Santé & Bien-Être"
        className="w-11 h-11 rounded-xl object-cover border border-[#E8C5D0]/30 shadow-sm"
      />
      <div className="leading-none">
        <span className="font-display italic text-2xl text-white block">
          Luxo Clinique
        </span>
        <span className="text-[10px] uppercase tracking-[0.24em] text-[#E8C5D0]">
          Santé &amp; Bien-Être · Constantine
        </span>
      </div>
    </div>
  );
}
