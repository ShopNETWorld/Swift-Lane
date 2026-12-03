import React from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import CourierPartners from '../components/CourierPartners';
import ShippingCalculator from '../components/ShippingCalculator';
import TestimonialSection from '../components/TestimonialSection';
import FAQSection from '../components/FAQSection';
import { Plane, Ship, Globe, CheckCircle2, ArrowUpRight, Shield, Radar, FileCheck2 } from 'lucide-react';
import { translations } from '../i18n/translations';

export default function Home({ lang = 'en' }) {
  const t = translations[lang] || translations.en;

  return (
    <div className="pb-16">
      {/* 1. ASYMMETRIC SPLIT BENTO HERO */}
      <HeroSlider lang={lang} />

      {/* 2. ARCHITECTURAL METRICS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-[#0D2622] rounded-2xl p-6 border border-[#DCE2D9] dark:border-[#1E463F] shadow-sm">
            <p className="text-3xl sm:text-4xl font-black font-display text-[#059669] dark:text-[#10B981]">220+</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-emerald-100/75 mt-1">{t.statCountries}</p>
          </div>
          <div className="bg-white dark:bg-[#0D2622] rounded-2xl p-6 border border-[#DCE2D9] dark:border-[#1E463F] shadow-sm">
            <p className="text-3xl sm:text-4xl font-black font-display text-[#0D2622] dark:text-white">4.8M+</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-emerald-100/75 mt-1">{t.statParcels}</p>
          </div>
          <div className="bg-white dark:bg-[#0D2622] rounded-2xl p-6 border border-[#DCE2D9] dark:border-[#1E463F] shadow-sm">
            <p className="text-3xl sm:text-4xl font-black font-display text-[#059669] dark:text-[#10B981]">99.8%</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-emerald-100/75 mt-1">{t.statOnTime}</p>
          </div>
          <div className="bg-white dark:bg-[#0D2622] rounded-2xl p-6 border border-[#DCE2D9] dark:border-[#1E463F] shadow-sm">
            <p className="text-3xl sm:text-4xl font-black font-display text-[#0D2622] dark:text-white">24/7</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-emerald-100/75 mt-1">{t.statTelemetry}</p>
          </div>
        </div>
      </section>

      {/* 3. BENTO SERVICES ECOSYSTEM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-[11px] font-bold text-[#059669] dark:text-[#10B981] uppercase tracking-widest bg-[#E6F4EF] dark:bg-[#153832] px-3 py-1 rounded-md">
              {t.servicesTag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0D2622] dark:text-white font-display">
              {t.servicesTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-emerald-100/75">
              {t.servicesSubtitle}
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D2622] dark:bg-[#10B981] text-white dark:text-[#081916] text-xs font-bold hover:opacity-90 transition-opacity shrink-0 self-start md:self-auto"
          >
            <span>Explore All Services</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Large Tile: Priority Air Express */}
          <div className="lg:col-span-6 bg-[#0D2622] text-white rounded-3xl p-8 border border-[#1E463F] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#10B981] text-[#081916] flex items-center justify-center">
                  <Plane className="w-6 h-6" />
                </div>
                <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 rounded bg-[#081916] border border-[#1E463F] text-[#10B981]">
                  FASTEST LANE
                </span>
              </div>
              <h3 className="text-2xl font-black font-display">{t.airTitle}</h3>
              <p className="text-sm text-emerald-100/80 leading-relaxed">{t.airDesc}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#1E463F]">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-50">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>{t.airPoint1}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-50">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>{t.airPoint2}</span>
              </div>
            </div>
          </div>

          {/* Right Stacked Bento Tiles */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-7 border border-[#DCE2D9] dark:border-[#1E463F] flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#E6F4EF] dark:bg-[#153832] text-[#059669] dark:text-[#10B981] flex items-center justify-center">
                  <Ship className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0D2622] dark:text-white font-display">{t.oceanTitle}</h3>
                <p className="text-xs text-slate-600 dark:text-emerald-100/75 leading-relaxed">{t.oceanDesc}</p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-emerald-100">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#10B981] shrink-0" /> {t.oceanPoint1}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#10B981] shrink-0" /> {t.oceanPoint2}</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-7 border border-[#DCE2D9] dark:border-[#1E463F] flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#E6F4EF] dark:bg-[#153832] text-[#059669] dark:text-[#10B981] flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0D2622] dark:text-white font-display">{t.customsTitle}</h3>
                <p className="text-xs text-slate-600 dark:text-emerald-100/75 leading-relaxed">{t.customsDesc}</p>
              </div>
              <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-emerald-100">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#10B981] shrink-0" /> {t.customsPoint1}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#10B981] shrink-0" /> {t.customsPoint2}</li>
              </ul>
            </div>

            {/* Bottom Full-Span Operational Strip */}
            <div className="sm:col-span-2 bg-white dark:bg-[#0D2622] rounded-2xl p-5 border border-[#DCE2D9] dark:border-[#1E463F] grid grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <Radar className="w-5 h-5 text-[#059669] dark:text-[#10B981] shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#0D2622] dark:text-white">Live GPS</p>
                  <p className="text-[11px] text-slate-500 dark:text-emerald-200/70">Checkpoint Scans</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FileCheck2 className="w-5 h-5 text-[#059669] dark:text-[#10B981] shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#0D2622] dark:text-white">Instant AWB</p>
                  <p className="text-[11px] text-slate-500 dark:text-emerald-200/70">Labels &amp; Receipts</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#059669] dark:text-[#10B981] shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#0D2622] dark:text-white">Zero-Loss</p>
                  <p className="text-[11px] text-slate-500 dark:text-emerald-200/70">Chain of Custody</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MULTI-CARRIER NETWORK */}
      <CourierPartners lang={lang} />

      {/* 5. INTERACTIVE SHIPPING CALCULATOR */}
      <ShippingCalculator lang={lang} />

      {/* 6. CLIENT TESTIMONIALS */}
      <TestimonialSection lang={lang} />

      {/* 7. FAQ ACCORDION */}
      <FAQSection lang={lang} />
    </div>
  );
}
