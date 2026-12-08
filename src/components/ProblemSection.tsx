import React from 'react';

const PROBLEMS = [
  {
    num: '01',
    title: 'Finding Parking',
    description:
      'Drivers often have to search multiple locations before finding a suitable parking space.',
    tag: 'DEMAND FRICTION',
    visual: (
      <svg viewBox="0 0 280 180" className="w-full h-auto" aria-hidden="true">
        <rect x="12" y="16" width="256" height="148" rx="16" fill="#061A11" stroke="#1E4B35" />
        <path
          d="M42 128 C 75 60, 120 140, 155 72 C 180 30, 215 95, 240 58"
          fill="none"
          stroke="#00C978"
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
        <circle cx="42" cy="128" r="6" fill="#F3F3E9" />
        <circle cx="155" cy="72" r="6" fill="#00C978" />
        <circle cx="240" cy="58" r="10" fill="none" stroke="#00C978" strokeWidth="2" />
        <text x="235" y="62" fill="#F3F3E9" fontSize="11" fontWeight="bold" fontFamily="monospace">
          ?
        </text>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Unused Parking Supply',
    description:
      'Apartments, commercial buildings and private property owners may have parking capacity that is not effectively connected with people who need it.',
    tag: 'DISCONNECTED CAPACITY',
    visual: (
      <svg viewBox="0 0 280 180" className="w-full h-auto" aria-hidden="true">
        <rect x="12" y="16" width="256" height="148" rx="16" fill="#061A11" stroke="#1E4B35" />
        <rect x="34" y="42" width="48" height="96" rx="8" fill="#0E3423" stroke="#2D6A4E" />
        <rect x="94" y="42" width="48" height="96" rx="8" fill="#0E3423" stroke="#2D6A4E" />
        <rect x="154" y="42" width="48" height="96" rx="8" fill="#0A291B" stroke="#00C978" strokeDasharray="4 4" />
        <rect x="214" y="42" width="34" height="96" rx="8" fill="#0A291B" stroke="#00C978" strokeDasharray="4 4" />
        <text x="51" y="95" fill="#7FB599" fontSize="14" fontWeight="bold" fontFamily="monospace">
          P
        </text>
        <text x="111" y="95" fill="#7FB599" fontSize="14" fontWeight="bold" fontFamily="monospace">
          P
        </text>
        <text x="171" y="95" fill="#00C978" fontSize="12" fontWeight="bold" fontFamily="monospace">
          IDLE
        </text>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'EV Charging Discovery',
    description:
      'EV users need a simpler way to discover charging facilities and understand their available options.',
    tag: 'CHARGING CLARITY',
    visual: (
      <svg viewBox="0 0 280 180" className="w-full h-auto" aria-hidden="true">
        <rect x="12" y="16" width="256" height="148" rx="16" fill="#061A11" stroke="#1E4B35" />
        <circle cx="140" cy="90" r="46" fill="none" stroke="#1E4B35" strokeWidth="2" />
        <circle cx="140" cy="90" r="30" fill="#0E3423" stroke="#00C978" strokeWidth="2" />
        <path d="M143 72 L131 92 H141 L137 108 L150 87 H140 Z" fill="#00C978" />
        <circle cx="62" cy="54" r="4" fill="#7FB599" />
        <circle cx="218" cy="126" r="4" fill="#7FB599" />
      </svg>
    ),
  },
];

export const ProblemSection: React.FC = () => {
  return (
    <section
      id="problem"
      className="relative py-24 sm:py-32 lg:py-36 bg-forest text-cream bg-grid-dark overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 sm:mb-24">
          <div className="lg:col-span-8 space-y-5 reveal-up">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold text-emerald-zonr">01</span>
              <span className="h-px w-10 bg-emerald-zonr/50" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cream/70">
                THE PROBLEM
              </span>
            </div>
            <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-cream">
              A simple journey.
              <br />
              <span className="text-emerald-zonr">An unnecessary parking problem.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-4 text-cream/80 text-base sm:text-lg leading-relaxed reveal-up">
            <p>Every day, drivers spend valuable time searching for parking.</p>
            <p>
              Parking availability is often difficult to understand before reaching a destination.
              At the same time, many private and commercial parking spaces remain underutilised.
            </p>
            <p>
              For EV owners, discovering suitable charging facilities and understanding available
              charging options can add another layer of complexity.
            </p>
          </div>
        </div>

        {/* Three Editorial Problem Layouts */}
        <div className="space-y-8 sm:space-y-10">
          {PROBLEMS.map((item, idx) => (
            <article
              key={item.num}
              className="reveal-up group rounded-3xl bg-forest-deep/80 border border-white/10 hover:border-emerald-zonr/40 p-6 sm:p-10 lg:p-12 transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Large Numeral */}
                <div className="lg:col-span-2 flex lg:block items-baseline justify-between">
                  <span className="section-numeral text-6xl sm:text-7xl lg:text-8xl font-extrabold text-emerald-zonr/90 group-hover:text-emerald-zonr transition-colors">
                    {item.num}
                  </span>
                  <span className="lg:hidden font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                    {item.tag}
                  </span>
                </div>

                {/* Editorial Copy */}
                <div className="lg:col-span-6 space-y-3">
                  <span className="hidden lg:inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-zonr/80">
                    {item.tag}
                  </span>
                  <h3 className="editorial-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-cream">
                    {item.num} — {item.title}
                  </h3>
                  <p className="text-cream/75 text-base sm:text-lg leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>

                {/* Custom Visual */}
                <div className={`lg:col-span-4 ${idx % 2 === 1 ? 'lg:order-first lg:col-span-4' : ''}`}>
                  <div className="rounded-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                    {item.visual}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing Opportunity Statement */}
        <div className="reveal-up mt-16 sm:mt-20 pt-10 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="editorial-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-cream max-w-3xl">
            The opportunity is to connect{' '}
            <span className="text-emerald-zonr">parking demand</span> with available{' '}
            <span className="text-emerald-zonr">parking supply</span>.
          </p>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/50 shrink-0">
            01 / MARKET GAP
          </span>
        </div>
      </div>
    </section>
  );
};
