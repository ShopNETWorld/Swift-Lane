import React, { useState, useMemo } from 'react';
import { HelpCircle, ChevronDown, Search, ShieldAlert } from 'lucide-react';
import { translations } from '../i18n/translations';

export default function FAQSection({ lang = 'en' }) {
  const t = translations[lang] || translations.en;
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState({ 0: true });

  const faqList = useMemo(() => [
    { id: 0, q: t.q1, a: t.a1, category: 'Telemetry & GPS' },
    { id: 1, q: t.q2, a: t.a2, category: 'Delivery Times' },
    { id: 2, q: t.q3, a: t.a3, category: 'Customs Clearance' },
    { id: 3, q: t.q4, a: t.a4, category: 'Prohibited Goods' },
    { id: 4, q: t.q5, a: t.a5, category: 'Insurance & Safety' },
    { id: 5, q: t.q6, a: t.a6, category: 'Documents & Labels' }
  ], [t]);

  const toggleItem = (idx) => {
    setOpenItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const filteredFaqs = faqList.filter((item) =>
    item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.a.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sticky Header + Search */}
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#059669] dark:text-[#10B981] uppercase tracking-widest bg-[#E6F4EF] dark:bg-[#153832] px-3.5 py-1 rounded-md">
            <HelpCircle className="w-3.5 h-3.5" />
            {t.faqTag}
          </span>
          <h2 className="text-3xl font-black text-[#0D2622] dark:text-white font-display">
            {t.faqTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-emerald-100/75">
            {t.faqSubtitle}
          </p>

          <div className="relative pt-2">
            <Search className="absolute left-3.5 top-5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.faqSearchPlaceholder}
              className="w-full pl-10 pr-14 py-3 rounded-xl bg-white dark:bg-[#0D2622] border border-[#DCE2D9] dark:border-[#1E463F] text-xs sm:text-sm text-[#0D2622] dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#059669]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-5 text-xs font-bold text-[#059669] dark:text-[#10B981] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Right Accordion */}
        <div className="lg:col-span-7 space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-10 bg-white dark:bg-[#0D2622] rounded-2xl border border-[#DCE2D9] dark:border-[#1E463F] p-8">
              <ShieldAlert className="w-9 h-9 text-amber-500 mx-auto mb-2" />
              <p className="text-sm font-bold text-[#0D2622] dark:text-white">
                No matching questions found for &ldquo;{searchTerm}&rdquo;.
              </p>
              <p className="text-xs text-slate-500 dark:text-emerald-200/70 mt-1">
                Use our 24/7 AI Support assistant in the bottom-right corner for immediate help.
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = !!openItems[faq.id];
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-white dark:bg-[#0D2622] border-[#059669] dark:border-[#10B981]'
                      : 'bg-white dark:bg-[#0D2622]/70 border-[#DCE2D9] dark:border-[#1E463F]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#059669] dark:text-[#10B981]">
                        {faq.category}
                      </span>
                      <p className="text-sm font-bold text-[#0D2622] dark:text-white">{faq.q}</p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#059669] dark:text-[#10B981]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 dark:text-emerald-100/80 leading-relaxed border-t border-[#E5EAE2] dark:border-[#1E463F]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
