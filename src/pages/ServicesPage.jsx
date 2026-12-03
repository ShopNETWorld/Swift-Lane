import React from 'react';
import { Plane, Ship, ShieldCheck, Globe, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import CourierPartners from '../components/CourierPartners';

export default function ServicesPage({ lang = 'en' }) {
  return (
    <div className="pb-16 space-y-14">
      <section className="bg-[#0D2622] text-white py-14 px-4 border-b-4 border-[#10B981]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#10B981] bg-[#081916] px-3.5 py-1 rounded-md border border-[#1E463F]">
              Worldwide Freight Solutions
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-display">
              Comprehensive Express Logistics
            </h1>
            <p className="text-emerald-100/80 text-sm sm:text-base">
              From overnight express parcels to full ocean container lines, Swift Lane connects your supply chain globally.
            </p>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#10B981] hover:bg-emerald-400 text-[#081916] text-xs font-extrabold shrink-0 self-start md:self-auto transition-colors"
          >
            <span>Book a Shipment</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-8 border border-[#DCE2D9] dark:border-[#1E463F] space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-[#10B981] flex items-center justify-center">
              <Plane className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-[#0D2622] dark:text-white font-display">Door-to-Door Air Express</h3>
            <p className="text-sm text-slate-600 dark:text-emerald-100/75 leading-relaxed">
              Our priority express flight network operates daily cargo runs connecting North America, Europe, Asia-Pacific, and the Middle East. Includes real-time satellite telemetry and signature confirmation upon delivery.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold text-[#059669] dark:text-[#10B981]">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> 1–3 Day Transit</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Automated AWB</span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-8 border border-[#DCE2D9] dark:border-[#1E463F] space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-[#10B981] flex items-center justify-center">
              <Ship className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-[#0D2622] dark:text-white font-display">Ocean Cargo &amp; Port Clearing</h3>
            <p className="text-sm text-slate-600 dark:text-emerald-100/75 leading-relaxed">
              Consolidated ocean freight (LCL/FCL) with integrated customs clearance at 300+ international maritime ports. Ideal for heavy machinery, raw materials, and high-volume commercial goods.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold text-[#059669] dark:text-[#10B981]">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> FCL &amp; LCL Containers</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Port Brokerage</span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-8 border border-[#DCE2D9] dark:border-[#1E463F] space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-[#10B981] flex items-center justify-center">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-[#0D2622] dark:text-white font-display">Customs &amp; Duty Brokerage</h3>
            <p className="text-sm text-slate-600 dark:text-emerald-100/75 leading-relaxed">
              Licensed customs brokers manage tariff classification, commercial invoices, and pre-cleared electronic declarations to prevent border holds.
            </p>
          </div>

          <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-8 border border-[#DCE2D9] dark:border-[#1E463F] space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-[#10B981] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-[#0D2622] dark:text-white font-display">High-Value &amp; Cold-Chain Security</h3>
            <p className="text-sm text-slate-600 dark:text-emerald-100/75 leading-relaxed">
              Tamper-evident seals, full cargo value insurance, and continuous temperature &amp; GPS telemetry for pharmaceuticals, electronics, and luxury goods.
            </p>
          </div>
        </div>
      </section>

      <CourierPartners lang={lang} />
    </div>
  );
}
