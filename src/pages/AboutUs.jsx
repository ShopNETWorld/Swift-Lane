import React from 'react';
import {
  Building, Calendar, ShieldCheck, Globe, Award, TrendingUp,
  CheckCircle2, Plane, Ship, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { translations } from '../i18n/translations';
import CourierPartners from '../components/CourierPartners';

export default function AboutUs({ lang = 'en' }) {
  const t = translations[lang] || translations.en;

  const milestones = [
    { year: '2011', title: 'Foundation in New York', desc: t.timeline2011, icon: Building },
    { year: '2015', title: 'European Hubs Expansion', desc: t.timeline2015, icon: Plane },
    { year: '2019', title: 'Ocean Freight & E-Commerce', desc: t.timeline2019, icon: Ship },
    { year: '2023', title: 'AI Telemetry & GPS Fleet', desc: t.timeline2023, icon: Globe },
    { year: '2026', title: 'Global Logistics Leader', desc: t.timeline2026, icon: Award },
  ];

  return (
    <div className="pb-16 space-y-16">
      {/* Header Banner */}
      <section className="bg-[#0D2622] text-white py-14 px-4 sm:px-6 lg:px-8 border-b-4 border-[#10B981]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#10B981] uppercase tracking-widest bg-[#081916] px-3.5 py-1.5 rounded-md border border-[#1E463F]">
              <Calendar className="w-3.5 h-3.5" />
              {t.aboutTag}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight">
              {t.aboutTitle}
            </h1>
            <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed">
              {t.aboutSubtitle}
            </p>
          </div>
          <Link
            to="/rates"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#10B981] hover:bg-emerald-400 text-[#081916] font-extrabold text-xs shrink-0 self-start lg:self-auto transition-colors"
          >
            <span>{t.calcTitle}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Story & Inception Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#059669] dark:text-[#10B981] uppercase tracking-wider">
                15 Years of Operational Precision
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0D2622] dark:text-white font-display">
                Built on Trust, Speed, and Global Connectivity
              </h2>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-emerald-100/80 leading-relaxed">
              <p className="border-l-4 border-[#059669] pl-4 font-semibold text-[#0D2622] dark:text-white">
                {t.aboutHistoryP1}
              </p>
              <p>{t.aboutHistoryP2}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0D2622] border border-[#DCE2D9] dark:border-[#1E463F] flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#059669] dark:text-[#10B981] shrink-0" />
                <div>
                  <p className="text-[11px] font-extrabold text-[#0D2622] dark:text-white">IATA Certified</p>
                  <p className="text-[10px] text-slate-500 dark:text-emerald-200/70">Air Cargo License</p>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0D2622] border border-[#DCE2D9] dark:border-[#1E463F] flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#059669] dark:text-[#10B981] shrink-0" />
                <div>
                  <p className="text-[11px] font-extrabold text-[#0D2622] dark:text-white">ISO 9001:2015</p>
                  <p className="text-[10px] text-slate-500 dark:text-emerald-200/70">Quality Assurance</p>
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0D2622] border border-[#DCE2D9] dark:border-[#1E463F] flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <Award className="w-5 h-5 text-[#059669] dark:text-[#10B981] shrink-0" />
                <div>
                  <p className="text-[11px] font-extrabold text-[#0D2622] dark:text-white">WCO Compliant</p>
                  <p className="text-[10px] text-slate-500 dark:text-emerald-200/70">Customs Protocol</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0D2622] text-white rounded-3xl p-8 space-y-6 border border-[#1E463F]">
            <div className="flex items-center justify-between border-b border-[#1E463F] pb-4">
              <div>
                <span className="text-[11px] font-bold text-[#10B981] uppercase tracking-wider block">Official Inception</span>
                <p className="text-4xl font-black font-display">2011</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#10B981] text-[#081916] flex items-center justify-center font-black text-lg">
                15+
              </div>
            </div>

            <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
              &ldquo;When we launched in 2011, international shipping was opaque and fragmented. Swift Lane unified direct airline cargo agreements with automated GPS telemetry, giving clients complete clarity over every mile.&rdquo;
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1E463F]">
              <div>
                <p className="text-2xl font-black font-display text-[#10B981]">220+</p>
                <p className="text-[11px] text-emerald-100/70 font-semibold uppercase tracking-wider">{t.statCountries}</p>
              </div>
              <div>
                <p className="text-2xl font-black font-display text-white">4.8M+</p>
                <p className="text-[11px] text-emerald-100/70 font-semibold uppercase tracking-wider">{t.statParcels}</p>
              </div>
              <div>
                <p className="text-2xl font-black font-display text-white">99.8%</p>
                <p className="text-[11px] text-emerald-100/70 font-semibold uppercase tracking-wider">{t.statOnTime}</p>
              </div>
              <div>
                <p className="text-2xl font-black font-display text-[#10B981]">24/7</p>
                <p className="text-[11px] text-emerald-100/70 font-semibold uppercase tracking-wider">{t.statTelemetry}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-10">
          <span className="text-[11px] font-bold text-[#059669] dark:text-[#10B981] uppercase tracking-widest bg-[#E6F4EF] dark:bg-[#153832] px-3 py-1 rounded-md">
            Journey Through Time
          </span>
          <h2 className="text-3xl font-black text-[#0D2622] dark:text-white font-display">
            Milestones of Innovation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {milestones.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-[#0D2622] p-5 rounded-2xl border border-[#DCE2D9] dark:border-[#1E463F] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-mono font-black text-[#059669] dark:text-[#10B981]">{m.year}</span>
                  <div className="w-8 h-8 rounded-lg bg-[#E6F4EF] dark:bg-[#153832] text-[#059669] dark:text-[#10B981] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-extrabold text-[#0D2622] dark:text-white">{m.title}</h3>
                <p className="text-xs text-slate-600 dark:text-emerald-100/75 leading-relaxed">{m.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black text-[#0D2622] dark:text-white font-display mb-8">
          {t.aboutValuesTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-7 border border-[#DCE2D9] dark:border-[#1E463F] space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-[#10B981] flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0D2622] dark:text-white">{t.valSpeed}</h3>
            <p className="text-xs text-slate-600 dark:text-emerald-100/75 leading-relaxed">{t.valSpeedDesc}</p>
          </div>

          <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-7 border border-[#DCE2D9] dark:border-[#1E463F] space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-[#10B981] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0D2622] dark:text-white">{t.valSecurity}</h3>
            <p className="text-xs text-slate-600 dark:text-emerald-100/75 leading-relaxed">{t.valSecurityDesc}</p>
          </div>

          <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-7 border border-[#DCE2D9] dark:border-[#1E463F] space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-[#10B981] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0D2622] dark:text-white">{t.valCompliance}</h3>
            <p className="text-xs text-slate-600 dark:text-emerald-100/75 leading-relaxed">{t.valComplianceDesc}</p>
          </div>
        </div>
      </section>

      <CourierPartners lang={lang} />
    </div>
  );
}
