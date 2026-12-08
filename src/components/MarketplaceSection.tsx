import React from 'react';

const PARTNER_CATEGORIES = [
  {
    title: 'INDIVIDUAL PARKING OWNERS',
    description: 'Help private owners make suitable unused parking spaces discoverable.',
  },
  {
    title: 'RESIDENTIAL COMMUNITIES',
    description: 'Explore opportunities to organise and manage parking availability.',
  },
  {
    title: 'COMMERCIAL PROPERTIES',
    description:
      'Connect offices, shopping destinations, business centres and other commercial properties with potential parking users.',
  },
  {
    title: 'PARKING OPERATORS',
    description: 'Provide a digital channel for discovering and managing parking inventory.',
  },
  {
    title: 'EV CHARGING OPERATORS',
    description:
      'Create opportunities to make charging facilities easier to discover through the platform.',
  },
];

export const MarketplaceSection: React.FC = () => {
  return (
    <section id="marketplace" className="py-24 sm:py-32 lg:py-36 bg-cream text-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="space-y-6 mb-16 sm:mb-20">
          <div className="space-y-5 reveal-up">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold text-forest">05</span>
              <span className="h-px w-10 bg-forest/30" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-forest/70">
                THE OPPORTUNITY
              </span>
            </div>
            <h2 className="editorial-heading text-3xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.5rem] font-extrabold text-forest">
              <span className="block lg:whitespace-nowrap">Parking spaces are everywhere.</span>
              <span className="block lg:whitespace-nowrap text-ink/75">
                Access is the missing connection.
              </span>
            </h2>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 reveal-up">
            <p className="text-base sm:text-lg text-ink/80 leading-relaxed max-w-2xl">
              ZONR is being developed as a marketplace connecting parking demand with available
              parking supply.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-forest/65 shrink-0">
              Target Partner Categories &amp; Business Development Opportunities
            </p>
          </div>
        </div>

        {/* Urban Infrastructure Illustration + Category Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Custom Urban Ecosystem Illustration */}
          <div className="lg:col-span-5 reveal-up">
            <div className="rounded-[2rem] bg-forest p-6 sm:p-8 text-cream shadow-xl">
              <svg
                viewBox="0 0 420 420"
                className="w-full h-auto"
                role="img"
                aria-label="Urban parking infrastructure connected through ZONR"
              >
                {/* Background rings */}
                <circle
                  cx="210"
                  cy="210"
                  r="155"
                  fill="none"
                  stroke="#00C978"
                  strokeOpacity="0.22"
                  strokeDasharray="6 6"
                  className="animate-dash-flow"
                />
                <circle
                  cx="210"
                  cy="210"
                  r="95"
                  fill="none"
                  stroke="#F3F3E9"
                  strokeOpacity="0.12"
                />

                {/* Connecting lines from center to 5 urban nodes */}
                <line x1="210" y1="210" x2="210" y2="55" stroke="#00C978" strokeWidth="1.5" strokeOpacity="0.6" />
                <line x1="210" y1="210" x2="355" y2="155" stroke="#00C978" strokeWidth="1.5" strokeOpacity="0.6" />
                <line x1="210" y1="210" x2="305" y2="340" stroke="#00C978" strokeWidth="1.5" strokeOpacity="0.6" />
                <line x1="210" y1="210" x2="115" y2="340" stroke="#00C978" strokeWidth="1.5" strokeOpacity="0.6" />
                <line x1="210" y1="210" x2="65" y2="155" stroke="#00C978" strokeWidth="1.5" strokeOpacity="0.6" />

                {/* Center ZONR Hub */}
                <circle cx="210" cy="210" r="44" fill="#00C978" />
                <text
                  x="210"
                  y="216"
                  textAnchor="middle"
                  fill="#061A11"
                  fontSize="18"
                  fontWeight="800"
                >
                  ZONR
                </text>

                {/* Node 1: Commercial */}
                <rect x="155" y="25" width="110" height="44" rx="12" fill="#061A11" stroke="#2D6A4E" />
                <text x="210" y="51" textAnchor="middle" fill="#F3F3E9" fontSize="11" fontWeight="700">
                  COMMERCIAL
                </text>

                {/* Node 2: Residential */}
                <rect x="295" y="133" width="110" height="44" rx="12" fill="#061A11" stroke="#2D6A4E" />
                <text x="350" y="159" textAnchor="middle" fill="#F3F3E9" fontSize="11" fontWeight="700">
                  RESIDENTIAL
                </text>

                {/* Node 3: EV Charging */}
                <rect x="245" y="322" width="120" height="44" rx="12" fill="#061A11" stroke="#00C978" />
                <text x="305" y="348" textAnchor="middle" fill="#00C978" fontSize="11" fontWeight="700">
                  ⚡ EV OPERATORS
                </text>

                {/* Node 4: Parking Operators */}
                <rect x="55" y="322" width="120" height="44" rx="12" fill="#061A11" stroke="#2D6A4E" />
                <text x="115" y="348" textAnchor="middle" fill="#F3F3E9" fontSize="11" fontWeight="700">
                  OPERATORS
                </text>

                {/* Node 5: Individual */}
                <rect x="15" y="133" width="110" height="44" rx="12" fill="#061A11" stroke="#2D6A4E" />
                <text x="70" y="159" textAnchor="middle" fill="#F3F3E9" fontSize="11" fontWeight="700">
                  INDIVIDUALS
                </text>
              </svg>
              <p className="mt-4 text-xs font-mono text-cream/65 text-center">
                Target supply categories for network onboarding
              </p>
            </div>
          </div>

          {/* 5 Target Categories */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PARTNER_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.title}
                className={`reveal-up rounded-3xl bg-cream-soft border border-forest/10 p-6 sm:p-7 hover:border-forest/35 transition-all duration-300 ${
                  idx === PARTNER_CATEGORIES.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="font-mono text-[11px] font-bold text-emerald-muted uppercase tracking-[0.18em]">
                  Target Category 0{idx + 1}
                </span>
                <h3 className="font-display font-bold text-xl text-forest mt-2 mb-2">
                  {cat.title}
                </h3>
                <p className="text-sm sm:text-base text-ink/75 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
