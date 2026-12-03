import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sun, Moon, Globe, Menu, X, ArrowUpRight, UserCheck, LogOut, Download, Radio } from 'lucide-react';
import Logo from './Logo';
import { translations } from '../i18n/translations';

export default function Header({ theme, toggleTheme, lang, setLang, user, onLogout, canInstallPwa, onInstallPwa }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const t = translations[lang] || translations.en;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.navHome, path: '/' },
    { name: t.navTracking, path: '/tracking' },
    { name: t.navServices, path: '/services' },
    { name: t.navAbout, path: '/about' },
    { name: t.navRates, path: '/rates' },
    { name: t.navContact, path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 no-print">
      {/* Top Utility Strip */}
      <div className="bg-[#0D2622] text-emerald-100/90 text-[11px] font-medium border-b border-[#1E463F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
              <Radio className="w-3 h-3 text-[#10B981]" />
              <span>220+ Countries Active</span>
            </span>
            <span className="hidden sm:inline text-emerald-200/40">|</span>
            <span className="hidden sm:inline font-mono text-emerald-200/80">goswiftlane.com</span>
          </div>

          <div className="flex items-center gap-3">
            {canInstallPwa && (
              <button
                onClick={onInstallPwa}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#10B981] text-[#081916] font-bold hover:bg-emerald-300 transition-colors cursor-pointer"
              >
                <Download className="w-3 h-3" />
                <span>Install App</span>
              </button>
            )}
            <div className="flex items-center gap-1 bg-[#153832] rounded px-2 py-0.5">
              <Globe className="w-3 h-3 text-[#10B981]" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label="Language"
                className="bg-transparent text-white focus:outline-none cursor-pointer text-[11px] font-semibold"
              >
                <option value="en" className="text-slate-900">EN</option>
                <option value="es" className="text-slate-900">ES</option>
                <option value="fr" className="text-slate-900">FR</option>
                <option value="de" className="text-slate-900">DE</option>
                <option value="ar" className="text-slate-900">AR</option>
                <option value="zh" className="text-slate-900">ZH</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/95 dark:bg-[#0D2622]/95 backdrop-blur-md border-[#DCE2D9] dark:border-[#1E463F] shadow-sm py-2.5'
            : 'bg-white dark:bg-[#0D2622] border-[#E5EAE2] dark:border-[#1E463F] py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
            <Logo />
          </Link>

          {/* Segmented Pill Nav (Desktop) */}
          <nav className="hidden lg:flex items-center bg-[#F2F4EF] dark:bg-[#081916] p-1 rounded-xl border border-[#E2E6DF] dark:border-[#1E463F]">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0D2622] dark:bg-[#10B981] text-white dark:text-[#081916] shadow-xs'
                      : 'text-slate-700 dark:text-emerald-100/80 hover:text-[#059669] dark:hover:text-[#10B981]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-[#F2F4EF] dark:bg-[#081916] border border-[#E2E6DF] dark:border-[#1E463F] text-slate-700 dark:text-emerald-200 hover:border-[#059669] transition-colors cursor-pointer"
              title="Toggle Dark/Light Mode"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#0D2622]" />}
            </button>

            {user ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-white text-xs font-bold border border-[#1E463F] hover:bg-[#153832] transition-colors cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5 text-[#10B981]" />
                  <span className="capitalize">{user.role}</span>
                </button>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/dashboard"
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#0D2622] dark:text-emerald-100 hover:bg-[#F2F4EF] dark:hover:bg-[#153832] transition-colors"
              >
                {t.portalLogin}
              </Link>
            )}

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition-colors"
            >
              <span>{t.ctaButton}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-[#F2F4EF] dark:bg-[#081916] border border-[#E2E6DF] dark:border-[#1E463F] text-slate-700 dark:text-emerald-200"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#0D2622]" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#0D2622] text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0D2622] border-b border-[#DCE2D9] dark:border-[#1E463F] px-4 pt-3 pb-6 space-y-2 shadow-xl">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                  isActive
                    ? 'bg-[#0D2622] dark:bg-[#10B981] text-white dark:text-[#081916]'
                    : 'text-slate-800 dark:text-emerald-100 hover:bg-[#F2F4EF] dark:hover:bg-[#153832]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#E5EAE2] dark:border-[#1E463F] grid grid-cols-2 gap-2.5">
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center px-4 py-3 rounded-xl bg-[#0D2622] dark:bg-[#153832] text-white font-bold text-xs border border-[#1E463F]"
            >
              {user ? `${user.role} Portal` : t.portalLogin}
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center px-4 py-3 rounded-xl bg-[#059669] text-white font-bold text-xs"
            >
              {t.ctaButton}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
