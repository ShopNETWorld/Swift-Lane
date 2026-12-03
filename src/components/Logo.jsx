import React from 'react';

export default function Logo({ className = '', textClass = 'text-xl', showText = true, inverted = false }) {
  return (
    <div className={`inline-flex items-center gap-3 cursor-pointer select-none ${className}`}>
      <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#0D2622] border border-[#1E463F] shadow-sm overflow-hidden group shrink-0">
        <svg
          viewBox="0 0 100 100"
          className="w-7 h-7 transform group-hover:translate-x-0.5 transition-transform duration-300"
          fill="none"
          aria-hidden="true"
        >
          <path d="M22 26H56L80 50L56 74H40L64 50L40 26H22Z" fill="#10B981" />
          <path d="M20 43H43L50 50L43 57H20V43Z" fill="#FFFFFF" />
          <circle cx="77" cy="27" r="6" fill="#10B981" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <div className={`font-extrabold tracking-tight ${textClass} font-display flex items-center gap-1`}>
            <span className={inverted ? 'text-white' : 'text-[#0D2622] dark:text-white'}>SWIFT</span>
            <span className="text-[#059669] dark:text-[#10B981] font-black">LANE</span>
          </div>
          <span
            className={`text-[9px] font-bold tracking-[0.2em] uppercase mt-1 ${
              inverted ? 'text-emerald-300/80' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Global Logistics
          </span>
        </div>
      )}
    </div>
  );
}
