import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

export default function CourierPartners({ lang = 'en' }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const partners = [
    {
      name: 'Swift Lane Express',
      badge: 'PROPRIETARY NETWORK',
      tagline: 'Ultra-Fast Priority Global Air Courier',
      logoBg: 'bg-[#0D2622] text-[#10B981]',
      category: 'EXPRESS',
      speed: '1 - 3 Days',
      coverage: '220+ Countries',
      basePrice: '$25.00',
      perKg: '$4.50',
      features: ['Customs Fast-Track', 'Door-to-Door Pickup', 'Live GPS Telemetry', '100% Value Insurance']
    },
    {
      name: 'DHL Express',
      badge: 'INTEGRATED PARTNER',
      tagline: 'Worldwide Air Express Delivery',
      logoBg: 'bg-amber-400 text-red-700',
      category: 'EXPRESS',
      speed: '2 - 4 Days',
      coverage: '220 Countries',
      basePrice: '$35.00',
      perKg: '$6.00',
      features: ['Time-Definite Delivery', 'On-Demand Delivery', 'Global Trade Management']
    },
    {
      name: 'FedEx World Express',
      badge: 'INTEGRATED PARTNER',
      tagline: 'International Priority Logistics',
      logoBg: 'bg-purple-900 text-amber-300',
      category: 'EXPRESS',
      speed: '2 - 4 Days',
      coverage: '220 Countries',
      basePrice: '$34.00',
      perKg: '$5.80',
      features: ['FedEx International Priority', 'Customs Brokerage', 'Temperature Control']
    },
    {
      name: 'UPS Worldwide Saver',
      badge: 'INTEGRATED PARTNER',
      tagline: 'Guaranteed Day-Definite Delivery',
      logoBg: 'bg-amber-900 text-amber-200',
      category: 'EXPRESS',
      speed: '3 - 5 Days',
      coverage: '200+ Countries',
      basePrice: '$32.00',
      perKg: '$5.50',
      features: ['UPS My Choice Alert', 'Supply Chain Solutions', 'Duty Pre-Payment']
    },
    {
      name: 'Aramex Global',
      badge: 'MIDDLE EAST & ASIA',
      tagline: 'Regional & Cross-Border Courier',
      logoBg: 'bg-red-700 text-white',
      category: 'REGIONAL',
      speed: '4 - 7 Days',
      coverage: '180+ Countries',
      basePrice: '$22.00',
      perKg: '$4.00',
      features: ['GCC Fast Lane', 'E-Commerce Logistics', 'Cash on Delivery Support']
    },
    {
      name: 'Maersk Container Line',
      badge: 'OCEAN CARGO LEAD',
      tagline: 'Integrated Ocean Container Freight',
      logoBg: 'bg-cyan-800 text-white',
      category: 'OCEAN',
      speed: '10 - 15 Days',
      coverage: '300+ Ports',
      basePrice: '$15.00',
      perKg: '$2.00',
      features: ['FCL & LCL Containers', 'Port-to-Port Hubs', 'Heavy Industrial Cargo']
    }
  ];

  const filtered = selectedCategory === 'ALL'
    ? partners
    : partners.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-16 bg-white dark:bg-[#0D2622]/40 border-y border-[#E2E6DF] dark:border-[#1E463F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D2622] text-[#10B981] text-[11px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Multi-Carrier Network</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0D2622] dark:text-white font-display">
              Consolidated Global Couriers
            </h2>
            <p className="text-sm text-slate-600 dark:text-emerald-100/75">
              Compare rates, dispatch labels, and track shipments across the world&apos;s leading carriers from one unified Swift Lane portal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['ALL', 'EXPRESS', 'REGIONAL', 'OCEAN'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#059669] text-white'
                    : 'bg-[#F2F4EF] dark:bg-[#081916] text-slate-700 dark:text-emerald-100 border border-[#DCE2D9] dark:border-[#1E463F] hover:border-[#059669]'
                }`}
              >
                {cat === 'ALL' ? 'All Networks' : `${cat} Freight`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((partner) => {
            const isOwn = partner.name.includes('Swift Lane');
            return (
              <div
                key={partner.name}
                className={`rounded-3xl p-6 flex flex-col justify-between space-y-5 border transition-colors ${
                  isOwn
                    ? 'bg-[#0D2622] text-white border-[#10B981] shadow-lg'
                    : 'bg-[#F6F7F4] dark:bg-[#081916] border-[#DCE2D9] dark:border-[#1E463F]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`px-3 py-1.5 rounded-lg font-display font-black text-xs ${partner.logoBg}`}>
                      {partner.name.split(' ')[0].toUpperCase()}
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                        isOwn
                          ? 'bg-[#10B981] text-[#081916]'
                          : 'bg-white dark:bg-[#0D2622] text-slate-600 dark:text-emerald-200 border border-[#DCE2D9] dark:border-[#1E463F]'
                      }`}
                    >
                      {partner.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className={`text-lg font-extrabold font-display ${isOwn ? 'text-white' : 'text-[#0D2622] dark:text-white'}`}>
                      {partner.name}
                    </h3>
                    <p className={`text-xs mt-0.5 ${isOwn ? 'text-emerald-100/75' : 'text-slate-500 dark:text-emerald-200/70'}`}>
                      {partner.tagline}
                    </p>
                  </div>

                  <div className={`grid grid-cols-2 gap-3 p-3 rounded-xl border ${isOwn ? 'bg-[#081916] border-[#1E463F]' : 'bg-white dark:bg-[#0D2622] border-[#DCE2D9] dark:border-[#1E463F]'}`}>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Transit</span>
                      <span className="text-xs font-mono font-bold">{partner.speed}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Base / Per Kg</span>
                      <span className="text-xs font-mono font-bold text-[#059669] dark:text-[#10B981]">
                        {partner.basePrice} + {partner.perKg}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {partner.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs font-medium">
                        <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                        <span className={isOwn ? 'text-emerald-50' : 'text-slate-700 dark:text-emerald-100/80'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`pt-3 border-t text-[11px] font-mono font-semibold flex justify-between ${isOwn ? 'border-[#1E463F] text-emerald-300' : 'border-[#E2E6DF] dark:border-[#1E463F] text-slate-500 dark:text-emerald-200/70'}`}>
                  <span>Coverage</span>
                  <span>{partner.coverage}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
