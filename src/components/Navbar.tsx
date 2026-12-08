import React, { useState, useEffect } from 'react';
import { Menu, X, Maximize2, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, LINKS } from '../data/zonrContent';

interface NavbarProps {
  activeSection: string;
  onStartPresentation: () => void;
  isPresentationMode: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onStartPresentation,
  isPresentationMode,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isPresentationMode) return null;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-md border-b border-forest/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* ZONR Logo Left */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <img
              src="./app-assets/icon.png"
              alt="ZONR logo"
              className="w-9 h-9 rounded-xl shadow-sm object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-forest leading-none">
                ZONR
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest/60 leading-tight mt-0.5">
                PlatzZonr
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-forest text-cream'
                      : 'text-ink/75 hover:text-forest hover:bg-forest/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Presentation Mode + Hanging Tab CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onStartPresentation}
              title="Enter Presentation Mode (P)"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-forest/20 bg-cream-soft/80 hover:bg-forest hover:text-cream text-forest text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-200"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Present</span>
            </button>

            <a
              href={LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-5 py-3 -mt-5 pt-6 rounded-b-2xl bg-forest hover:bg-emerald-zonr text-cream hover:text-forest-deep font-mono text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 shadow-md"
            >
              <span>Download App</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2.5 rounded-full bg-forest text-cream hover:bg-forest-deep transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-forest-deep/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-forest text-cream p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <img
                  src="./app-assets/icon.png"
                  alt="ZONR"
                  className="w-9 h-9 rounded-xl object-cover"
                />
                <span className="font-display font-extrabold text-xl">ZONR</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="group flex items-baseline justify-between py-3 border-b border-white/10 text-2xl font-display font-bold tracking-tight hover:text-emerald-zonr transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-white/40 group-hover:text-emerald-zonr">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartPresentation();
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full border border-white/20 text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Presentation Mode</span>
            </button>
            <a
              href={LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-emerald-zonr text-forest-deep font-bold text-sm"
            >
              <span>Download PlatzZonr</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
