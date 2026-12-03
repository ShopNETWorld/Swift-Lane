import React, { useState } from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { translations } from '../i18n/translations';

export default function TestimonialSection({ lang = 'en' }) {
  const t = translations[lang] || translations.en;
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: t.testi1Quote,
      author: t.testi1Author,
      role: t.testi1Role,
      company: 'BioVance Pharma AG',
      avatarInitials: 'ER',
      tag: 'Cold-Chain Medical Cargo'
    },
    {
      id: 2,
      quote: t.testi2Quote,
      author: t.testi2Author,
      role: t.testi2Role,
      company: 'ChronoLux Global Group',
      avatarInitials: 'MC',
      tag: 'Secured Luxury Timepieces'
    },
    {
      id: 3,
      quote: t.testi3Quote,
      author: t.testi3Author,
      role: t.testi3Role,
      company: 'Apex Industrial Hardware',
      avatarInitials: 'SJ',
      tag: 'Heavy Machinery & B2B Parts'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#059669] dark:text-[#10B981] uppercase tracking-widest bg-[#E6F4EF] dark:bg-[#153832] px-3.5 py-1 rounded-md">
          <ShieldCheck className="w-3.5 h-3.5" />
          {t.testiTag}
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-[#0D2622] dark:text-white font-display">
          {t.testiTitle}
        </h2>
        <p className="text-sm text-slate-600 dark:text-emerald-100/75">
          {t.testiSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {testimonials.map((item, idx) => {
          const isFeatured = idx === activeIndex;
          return (
            <div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`cursor-pointer transition-colors rounded-3xl p-7 flex flex-col justify-between border ${
                isFeatured
                  ? 'bg-[#0D2622] text-white border-[#10B981] shadow-lg'
                  : 'bg-white dark:bg-[#0D2622]/60 border-[#DCE2D9] dark:border-[#1E463F] hover:border-[#059669]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#10B981] text-[#10B981]" />
                    ))}
                  </div>
                  <Quote className={`w-7 h-7 ${isFeatured ? 'text-[#1E463F]' : 'text-slate-200 dark:text-[#1E463F]'}`} />
                </div>

                <span
                  className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                    isFeatured
                      ? 'bg-[#153832] text-[#10B981]'
                      : 'bg-[#F2F4EF] dark:bg-[#081916] text-slate-600 dark:text-emerald-200'
                  }`}
                >
                  {item.tag}
                </span>

                <p className={`text-xs sm:text-sm leading-relaxed ${isFeatured ? 'text-emerald-50' : 'text-slate-700 dark:text-emerald-100/80'}`}>
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className={`pt-5 mt-6 border-t flex items-center gap-3 ${isFeatured ? 'border-[#1E463F]' : 'border-[#E5EAE2] dark:border-[#1E463F]'}`}>
                <div className="w-10 h-10 rounded-xl bg-[#059669] text-white font-display font-bold flex items-center justify-center text-sm shrink-0">
                  {item.avatarInitials}
                </div>
                <div className="min-w-0">
                  <p className={`text-xs font-extrabold truncate ${isFeatured ? 'text-white' : 'text-[#0D2622] dark:text-white'}`}>
                    {item.author}
                  </p>
                  <p className={`text-[11px] truncate ${isFeatured ? 'text-emerald-200/75' : 'text-slate-500 dark:text-emerald-200/60'}`}>
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
