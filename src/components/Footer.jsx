import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { translations } from '../i18n/translations';

export default function Footer({ lang = 'en' }) {
  const t = translations[lang] || translations.en;

  return (
    <footer className="bg-[#0D2622] text-white pt-16 pb-8 border-t-4 border-[#10B981] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <Logo inverted />
          <p className="text-xs text-emerald-100/75 leading-relaxed">
            {t.footerDesc}
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#081916] border border-[#1E463F] text-[11px] font-semibold text-[#10B981]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ISO 28000 Supply Chain Security</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">{t.quickLinks}</h4>
          <ul className="space-y-2.5 text-xs text-emerald-100/75">
            <li><Link to="/tracking" className="hover:text-[#10B981] transition-colors">{t.navTracking}</Link></li>
            <li><Link to="/services" className="hover:text-[#10B981] transition-colors">{t.navServices}</Link></li>
            <li><Link to="/about" className="hover:text-[#10B981] transition-colors">{t.navAbout}</Link></li>
            <li><Link to="/rates" className="hover:text-[#10B981] transition-colors">{t.navRates}</Link></li>
            <li><Link to="/contact" className="hover:text-[#10B981] transition-colors">{t.navContact}</Link></li>
          </ul>
        </div>

        {/* Integrated Carriers */}
        <div>
          <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">{t.integratedCarriers}</h4>
          <ul className="space-y-2.5 text-xs text-emerald-100/75">
            <li>DHL Express Priority</li>
            <li>FedEx International</li>
            <li>UPS Worldwide Saver</li>
            <li>Aramex Global Network</li>
            <li>Maersk Ocean Cargo</li>
          </ul>
        </div>

        {/* Global Dispatch HQ */}
        <div className="space-y-3">
          <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">Global Dispatch HQ</h4>
          <p className="flex items-start gap-2 text-xs text-emerald-100/75">
            <MapPin className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
            <span>742 Fifth Avenue, New York, NY 10019, United States</span>
          </p>
          <p className="flex items-center gap-2 text-xs text-emerald-100/75">
            <Mail className="w-4 h-4 text-[#10B981] shrink-0" />
            <span>support@goswiftlane.com</span>
          </p>
          <p className="text-[11px] font-mono text-emerald-300/70 pt-1">
            https://goswiftlane.com
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-[#1E463F] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-100/60">
        <span>© 2026 Swift Lane Global Logistics Inc. (goswiftlane.com)</span>
        <span>{t.rightsReserved}</span>
      </div>
    </footer>
  );
}
