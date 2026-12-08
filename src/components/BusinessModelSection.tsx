import React from 'react';

const MODEL_PILLARS = [
  {
    num: '01',
    title: 'PARKING TRANSACTION FEES',
    description: 'Potential platform fees from eligible parking transactions.',
    status: 'Proposed Commercial Model',
  },
  {
    num: '02',
    title: 'EV CHARGING PARTNERSHIPS',
    description: 'Potential commercial agreements and service fees with charging operators.',
    status: 'Partner Opportunity',
  },
  {
    num: '03',
    title: 'PROPERTY PARTNERSHIPS',
    description:
      'Partnership opportunities with apartments, commercial buildings and parking operators.',
    status: 'Supply Expansion',
  },
  {
    num: '04',
    title: 'PARKING MANAGEMENT SOLUTIONS',
    description:
      'Future opportunities for digital parking management tools and subscription-based services for larger operators.',
    status: 'Future SaaS Layer',
  },
];

export const BusinessModelSection: React.FC = () => {
  return (
    <section
      id="business"
      className="py-24 sm:py-32 lg:py-36 bg-forest text-cream bg-grid-dark overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-8 space-y-5 reveal-up">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold text-emerald-zonr">06</span>
              <span className="h-px w-10 bg-emerald-zonr/50" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cream/70">
                HOW THE BUSINESS CAN GROW
              </span>
            </div>
            <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-cream">
              A platform built around
              <br />
              <span className="text-emerald-zonr">connected infrastructure.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 reveal-up">
            <p className="text-base sm:text-lg text-cream/75 leading-relaxed">
              Our business model is designed to grow as the network of parking spaces, operators
              and platform users expands.
            </p>
          </div>
        </div>

        {/* Four-part Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MODEL_PILLARS.map((item) => (
            <div
              key={item.num}
              className="reveal-up group rounded-3xl bg-forest-deep/85 border border-white/10 hover:border-emerald-zonr/50 p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="section-numeral text-5xl font-extrabold text-emerald-zonr/85 group-hover:text-emerald-zonr transition-colors">
                    {item.num}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cream/70">
                    {item.status}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-cream mb-3">
                  {item.num} — {item.title}
                </h3>
                <p className="text-cream/75 text-base leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/45">
                <span>ZONR REVENUE ARCHITECTURE</span>
                <span className="text-emerald-zonr opacity-0 group-hover:opacity-100 transition-opacity">
                  SCALES WITH NETWORK →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
