import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Plane, Ship, Globe, ShieldCheck, Clock, Award, ArrowRight, ArrowUpRight, Radio } from 'lucide-react';
import { translations } from '../i18n/translations';

export default function HeroSlider({ lang = 'en' }) {
  const [activeMode, setActiveMode] = useState(0);
  const [trackingInput, setTrackingInput] = useState('');
  const navigate = useNavigate();

  const t = translations[lang] || translations.en;

  const modes = [
    {
      id: 'air',
      label: 'Air Express',
      badge: 'PRIORITY AIR CORRIDOR',
      title: 'Precision Air Express Across 220+ Countries',
      subtitle: 'Door-to-door guaranteed transit with real-time GPS telemetry and automated customs brokerage.',
      statLabel: 'On-Time SLA',
      statValue: '99.8%',
      eta: '24 – 72 Hours',
      route: 'JFK ➔ LHR / FRA / DXB',
      icon: Plane,
      cta: 'Book Air Express',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'ocean',
      label: 'Ocean Cargo',
      badge: 'CONTAINER & PORT FREIGHT',
      title: 'High-Volume Ocean Freight & Port Logistics',
      subtitle: 'Full container (FCL) and consolidated (LCL) maritime lanes with end-to-end chain of custody.',
      statLabel: 'Annual Volume',
      statValue: '2.4M Tons',
      eta: '10 – 15 Days',
      route: 'SHA ➔ RTM / LAX / SIN',
      icon: Ship,
      cta: 'Calculate Ocean Rate',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'enterprise',
      label: 'Multi-Carrier',
      badge: 'UNIFIED DISPATCH HUB',
      title: 'Consolidated Global Multi-Carrier Network',
      subtitle: 'Single-dashboard dispatch across Swift Lane Express, DHL, FedEx, UPS, Aramex, and Maersk.',
      statLabel: 'Enterprise Clients',
      statValue: '45,000+',
      eta: 'Same-Day Dispatch',
      route: 'Global Hub Mesh',
      icon: Globe,
      cta: 'Open Dispatch Portal',
      image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  const current = modes[activeMode];
  const ModeIcon = current.icon;

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    if (trackingInput.trim()) {
      navigate(`/tracking?number=${encodeURIComponent(trackingInput.trim())}`);
    }
  };

  return (
    <section className="pt-8 pb-14 lg:pt-12 lg:pb-20 border-b border-[#E2E6DF] dark:border-[#1E463F] bg-[#F6F7F4] dark:bg-[#081210]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Editorial & Tracking Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0D2622] text-[#10B981] text-[11px] font-bold uppercase tracking-widest">
                <Radio className="w-3.5 h-3.5" />
                <span>{current.badge}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight leading-[1.06] font-display text-[#0D2622] dark:text-white">
                {current.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-emerald-100/75 max-w-2xl leading-relaxed">
                {current.subtitle}
              </p>
            </div>

            {/* Solid Framed Tracking Input */}
            <div className="space-y-3">
              <form
                onSubmit={handleTrackSubmit}
                className="bg-white dark:bg-[#0D2622] rounded-2xl p-2 border-2 border-[#0D2622] dark:border-[#10B981] shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
              >
                <div className="flex items-center gap-3 px-3 py-2 flex-1">
                  <Search className="w-5 h-5 text-[#059669] dark:text-[#10B981] shrink-0" />
                  <input
                    type="text"
                    value={trackingInput}
                    onChange={(e) => setTrackingInput(e.target.value)}
                    placeholder={t.trackPlaceholder}
                    className="w-full text-sm font-mono font-semibold bg-transparent border-none focus:outline-none text-[#0D2622] dark:text-white placeholder:text-slate-400 placeholder:font-sans"
                  />
                </div>
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold whitespace-nowrap transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.trackBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-emerald-200/70 px-1">
                <span className="font-semibold">Quick Sample:</span>
                <button
                  type="button"
                  onClick={() => setTrackingInput('SL-9842104-US')}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-[#0D2622] border border-[#DCE2D9] dark:border-[#1E463F] font-mono text-[11px] font-semibold text-[#0D2622] dark:text-[#10B981] hover:border-[#059669] transition-colors cursor-pointer"
                >
                  SL-9842104-US
                </button>
                <button
                  type="button"
                  onClick={() => setTrackingInput('SL-7734192-EU')}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-[#0D2622] border border-[#DCE2D9] dark:border-[#1E463F] font-mono text-[11px] font-semibold text-[#0D2622] dark:text-[#10B981] hover:border-[#059669] transition-colors cursor-pointer"
                >
                  SL-7734192-EU
                </button>
              </div>
            </div>

            {/* Trust Highlights Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E2E6DF] dark:border-[#1E463F]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E6F4EF] dark:bg-[#153832] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#059669] dark:text-[#10B981]" />
                </div>
                <span className="text-xs font-bold text-[#0D2622] dark:text-emerald-50">Insured Cargo</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E6F4EF] dark:bg-[#153832] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#059669] dark:text-[#10B981]" />
                </div>
                <span className="text-xs font-bold text-[#0D2622] dark:text-emerald-50">24/7 Telemetry</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E6F4EF] dark:bg-[#153832] flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#059669] dark:text-[#10B981]" />
                </div>
                <span className="text-xs font-bold text-[#0D2622] dark:text-emerald-50">Customs Cleared</span>
              </div>
            </div>
          </div>

          {/* Right Solid Dark Command Showcase Card */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-[#0D2622] text-white p-5 sm:p-6 border border-[#1E463F] shadow-xl flex flex-col justify-between space-y-5">
              {/* Mode Switcher Tabs */}
              <div className="grid grid-cols-3 gap-1.5 bg-[#081916] p-1 rounded-xl border border-[#1E463F]">
                {modes.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMode(idx)}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      activeMode === idx
                        ? 'bg-[#10B981] text-[#081916]'
                        : 'text-emerald-100/70 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {/* Image Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-[#1E463F] h-56 sm:h-64">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#081916]/90 border border-[#1E463F] text-[11px] font-mono font-bold text-[#10B981] flex items-center gap-1.5">
                  <ModeIcon className="w-3.5 h-3.5" />
                  <span>{current.route}</span>
                </div>
              </div>

              {/* Live Telemetry Readout */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#081916] border border-[#1E463F]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200/60">{current.statLabel}</p>
                  <p className="text-xl font-black font-display text-[#10B981] mt-0.5">{current.statValue}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#081916] border border-[#1E463F]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200/60">Transit Window</p>
                  <p className="text-base font-bold font-mono text-white mt-1">{current.eta}</p>
                </div>
              </div>

              {/* Card CTA */}
              <Link
                to="/dashboard"
                className="w-full py-3.5 px-5 rounded-xl bg-[#10B981] hover:bg-emerald-400 text-[#081916] font-extrabold text-sm flex items-center justify-between transition-colors"
              >
                <span>{current.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
