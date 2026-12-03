import React from 'react';
import ShippingCalculator from '../components/ShippingCalculator';
import { translations } from '../i18n/translations';
import { Calculator } from 'lucide-react';

export default function RatesPage({ lang = 'en' }) {
  const t = translations[lang] || translations.en;

  return (
    <div className="pb-16 space-y-8">
      <div className="bg-[#0D2622] text-white py-14 px-4 border-b-4 border-[#10B981]">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#081916] text-[#10B981] text-[11px] font-bold uppercase tracking-widest border border-[#1E463F]">
            <Calculator className="w-3.5 h-3.5" />
            {t.calcTag}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-display">{t.calcTitle}</h1>
          <p className="text-emerald-100/80 text-xs sm:text-sm max-w-2xl">{t.calcSubtitle}</p>
        </div>
      </div>

      <ShippingCalculator lang={lang} />
    </div>
  );
}
