import React, { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { PRODUCT_CAPABILITIES, LINKS } from '../data/zonrContent';
import { PhoneMockup } from './PhoneMockup';

export const ProductSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = PRODUCT_CAPABILITIES[activeIndex];

  return (
    <section
      id="product"
      className="relative py-24 sm:py-32 lg:py-36 bg-forest-deep text-cream bg-grid-dark"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-7 space-y-5 reveal-up">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold text-emerald-zonr">03</span>
              <span className="h-px w-10 bg-emerald-zonr/50" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cream/70">
                MEET PLATZZONR
              </span>
            </div>
            <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-cream">
              Built to make every
              <br />
              <span className="text-emerald-zonr">parking decision simpler.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5 reveal-up">
            <p className="text-base sm:text-lg text-cream/80 leading-relaxed">
              PlatzZonr is the Android application behind the ZONR platform. It brings parking
              discovery, reservation workflows, space management and EV charging discovery into one
              application.
            </p>
            <a
              href={LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-emerald-zonr text-forest-deep font-bold text-sm hover:bg-cream transition-colors"
            >
              <span>View PlatzZonr on Google Play</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Sticky Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Device Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center">
            <div className="relative w-full flex flex-col items-center">
              <PhoneMockup
                src={active.screenshot}
                alt={`PlatzZonr — ${active.title}: ${active.caption}`}
              />

              {/* Caption pill below phone */}
              <div className="mt-6 max-w-xs text-center space-y-1.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 font-mono text-[11px] text-emerald-zonr">
                  <span>CAPABILITY {active.num} / 12</span>
                </div>
                <p className="text-sm font-semibold text-cream">{active.title}</p>
                <p className="text-xs text-cream/65">{active.caption}</p>
              </div>
            </div>
          </div>

          {/* Interactive 12 Capabilities List */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRODUCT_CAPABILITIES.map((cap, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={cap.num}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`text-left rounded-2xl p-5 sm:p-6 border transition-all duration-300 ${
                      isSelected
                        ? 'bg-forest border-emerald-zonr shadow-lg shadow-emerald-zonr/10'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md ${
                          isSelected
                            ? 'bg-emerald-zonr text-forest-deep'
                            : 'bg-white/10 text-emerald-zonr'
                        }`}
                      >
                        {cap.num}
                      </span>
                      {isSelected && (
                        <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-zonr">
                          Previewing
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-cream mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-cream/70 leading-relaxed">{cap.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Accuracy & Scope Disclaimer */}
            <div className="mt-8 rounded-2xl bg-white/[0.04] border border-white/10 p-5 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-emerald-zonr shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-cream/70 leading-relaxed">
                <strong className="text-cream font-semibold">Platform Scope Note:</strong> Actual
                parking availability, facility features, EV charging options and pricing vary by
                location and host support. Reservation workflows depend on host confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
