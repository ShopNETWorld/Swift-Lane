import React, { useEffect, useState } from 'react';

export default function SplashScreen({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1250);
    const doneTimer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 1600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0D2622] flex flex-col items-center justify-center px-6 transition-opacity duration-350 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Swift Lane Loading"
    >
      <div className="flex flex-col items-center space-y-6">
        {/* Brand Mark */}
        <div className="w-20 h-20 rounded-2xl bg-[#081916] border-2 border-[#1E463F] flex items-center justify-center shadow-2xl">
          <svg viewBox="0 0 100 100" className="w-14 h-14" fill="none" aria-hidden="true">
            <path d="M22 26H56L80 50L56 74H40L64 50L40 26H22Z" fill="#10B981" />
            <path d="M20 43H43L50 50L43 57H20V43Z" fill="#FFFFFF" />
            <circle cx="77" cy="27" r="6" fill="#10B981" />
          </svg>
        </div>

        {/* Wordmark */}
        <div className="text-center space-y-1.5">
          <div className="font-display text-3xl sm:text-4xl font-black tracking-tight flex items-center justify-center gap-1.5">
            <span className="text-white">SWIFT</span>
            <span className="text-[#10B981]">LANE</span>
          </div>
          <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-emerald-200/70">
            goswiftlane.com
          </p>
        </div>

        {/* Solid Lane Progress Bar */}
        <div className="w-48 h-1.5 bg-[#153832] rounded-full overflow-hidden">
          <div className="h-full bg-[#10B981] rounded-full animate-splash-bar" />
        </div>
      </div>

      <p className="absolute bottom-8 text-[11px] font-medium text-emerald-200/50 tracking-wider uppercase">
        Global Express &amp; Telemetry Network
      </p>
    </div>
  );
}
