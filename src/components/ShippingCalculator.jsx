import React, { useState, useEffect } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';
import { translations } from '../i18n/translations';
import { apiFetch } from '../utils/api.js';

export default function ShippingCalculator({ lang = 'en' }) {
  const t = translations[lang] || translations.en;

  const [weight, setWeight] = useState(5.0);
  const [origin, setOrigin] = useState('United States');
  const [destination, setDestination] = useState('Germany');
  const [serviceType, setServiceType] = useState('EXPRESS_AIR');
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(false);

  const countries = [
    'United States', 'United Kingdom', 'Germany', 'Japan', 'France',
    'Canada', 'Australia', 'China', 'United Arab Emirates', 'Brazil',
    'India', 'Singapore', 'South Korea', 'South Africa', 'Mexico'
  ];

  const fetchRates = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/rates/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weight_kg: weight, service_type: serviceType })
      });
      const data = await res.json();
      if (res.ok) {
        setRates(data.options || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, [weight, serviceType]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="bg-white dark:bg-[#0D2622] rounded-3xl p-6 sm:p-10 border border-[#DCE2D9] dark:border-[#1E463F] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Inputs Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E6F4EF] dark:bg-[#153832] text-[#059669] dark:text-[#10B981] text-xs font-bold">
              <Calculator className="w-3.5 h-3.5" />
              <span>{t.calcTag}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0D2622] dark:text-white font-display">
              {t.calcTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-emerald-100/70">
              {t.calcSubtitle}
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-emerald-100 block mb-1.5">{t.originCountry}</label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F6F7F4] dark:bg-[#081916] text-[#0D2622] dark:text-white text-xs font-semibold border border-[#DCE2D9] dark:border-[#1E463F] focus:ring-2 focus:ring-[#059669] focus:outline-none"
                >
                  {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-emerald-100 block mb-1.5">{t.destinationCountry}</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F6F7F4] dark:bg-[#081916] text-[#0D2622] dark:text-white text-xs font-semibold border border-[#DCE2D9] dark:border-[#1E463F] focus:ring-2 focus:ring-[#059669] focus:outline-none"
                >
                  {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-emerald-100">{t.weightKg}</label>
                <span className="text-sm font-mono font-black text-[#059669] dark:text-[#10B981]">{weight} kg</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="50"
                step="0.5"
                value={weight}
                onChange={(e) => setWeight(parseFloat(e.target.value))}
                className="w-full accent-[#059669] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                <span>0.5 kg</span>
                <span>25 kg</span>
                <span>50 kg</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-emerald-100 block mb-2">{t.serviceSpeed}</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'EXPRESS_AIR', label: t.airTitle },
                  { id: 'PRIORITY_COURIER', label: 'Priority Courier' },
                  { id: 'OVERNIGHT', label: 'Overnight Air' },
                  { id: 'STANDARD_OCEAN', label: t.oceanTitle }
                ].map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setServiceType(srv.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      serviceType === srv.id
                        ? 'bg-[#0D2622] dark:bg-[#10B981] text-white dark:text-[#081916]'
                        : 'bg-[#F6F7F4] dark:bg-[#081916] text-slate-700 dark:text-emerald-100 border border-[#DCE2D9] dark:border-[#1E463F] hover:border-[#059669]'
                    }`}
                  >
                    {srv.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Output Rate Matrix */}
        <div className="lg:col-span-7 bg-[#F6F7F4] dark:bg-[#081916] rounded-2xl p-5 sm:p-6 border border-[#DCE2D9] dark:border-[#1E463F] flex flex-col justify-between space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-extrabold text-[#0D2622] dark:text-white font-display">
              Multi-Carrier Comparison (USD)
            </h4>
            <span className="text-xs font-mono font-semibold text-slate-500 dark:text-emerald-200/70">
              {origin} ➔ {destination} ({weight}kg)
            </span>
          </div>

          <div className="space-y-3">
            {loading && rates.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">Calculating live lane rates...</div>
            ) : (
              rates.map((r, idx) => {
                const isPrimary = r.courier_name.includes('Swift');
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl flex items-center justify-between transition-colors ${
                      isPrimary
                        ? 'bg-white dark:bg-[#0D2622] border-2 border-[#059669] dark:border-[#10B981]'
                        : 'bg-white dark:bg-[#0D2622] border border-[#DCE2D9] dark:border-[#1E463F]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-[#0D2622] dark:text-white">{r.courier_name}</span>
                        {isPrimary && (
                          <span className="bg-[#059669] text-white text-[9px] font-extrabold px-2 py-0.5 rounded uppercase">
                            Best Value
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-500 dark:text-emerald-200/70">Est. Transit: {r.estimated_days}</span>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-mono font-black text-[#059669] dark:text-[#10B981]">
                        ${r.cost_usd.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-slate-400 block font-bold">USD</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="pt-2">
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm transition-colors"
            >
              <span>Book &amp; Print Label for ${rates[0]?.cost_usd?.toFixed(2) || '25.00'} USD</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
