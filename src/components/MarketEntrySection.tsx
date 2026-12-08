import React, { useState } from 'react';

const STAGES = [
  {
    num: '01',
    city: 'VELLORE',
    phase: 'Planned Phase 1 · Initial Hub',
    description:
      'Establish the initial local partner network and validate parking discovery and booking workflows.',
    cx: 218,
    cy: 302,
  },
  {
    num: '02',
    city: 'CHENNAI',
    phase: 'Planned Phase 2 · Metro Entry',
    description:
      'Approach commercial properties, parking operators and EV charging partners.',
    cx: 248,
    cy: 294,
  },
  {
    num: '03',
    city: 'TAMIL NADU',
    phase: 'Planned Phase 3 · State Expansion',
    description: 'Expand the partner network across suitable locations.',
    cx: 205,
    cy: 332,
  },
  {
    num: '04',
    city: 'INDIA',
    phase: 'Planned Phase 4 · National Scale',
    description: 'Explore broader expansion once the marketplace model is validated.',
    cx: 185,
    cy: 195,
  },
];

export const MarketEntrySection: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="expansion" className="py-24 sm:py-32 lg:py-36 bg-sand text-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7 space-y-5 reveal-up">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold text-forest">08</span>
              <span className="h-px w-10 bg-forest/30" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-forest/70">
                OUR EXPANSION APPROACH
              </span>
            </div>
            <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-forest">
              Start focused.
              <br />
              Build locally.
              <br />
              <span className="text-emerald-muted">Expand with purpose.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 reveal-up">
            <p className="text-sm sm:text-base font-mono uppercase tracking-[0.12em] text-forest/75 bg-cream-soft/80 border border-forest/15 rounded-2xl p-5">
              Planned Market-Entry Strategy — sequenced geographic rollout, not current coverage.
            </p>
          </div>
        </div>

        {/* Map + 4-Stage Strategy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Animated India -> Tamil Nadu Expansion Map */}
          <div className="lg:col-span-5 reveal-up">
            <div className="rounded-[2rem] bg-forest text-cream p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-zonr">
                  PLANNED ROLLOUT TRAJECTORY
                </span>
                <span className="font-mono text-[11px] text-white/50">
                  Stage {STAGES[activeStage].num}
                </span>
              </div>

              <svg
                viewBox="0 0 380 400"
                className="w-full h-auto"
                role="img"
                aria-label="Planned expansion trajectory from Vellore and Chennai across Tamil Nadu to India"
              >
                {/* Stylized geometric silhouette of India */}
                <path
                  d="M175 28 L215 45 L228 82 L262 110 L315 118 L328 145 L292 165 L268 158 L260 205 L245 255 L252 292 L222 335 L195 375 L172 340 L145 270 L122 225 L88 188 L112 162 L98 130 L132 108 L152 65 Z"
                  fill="#061A11"
                  stroke="#23573E"
                  strokeWidth="2"
                />

                {/* Tamil Nadu focus region highlight */}
                <path
                  d="M210 282 L252 288 L244 335 L202 365 L190 330 Z"
                  fill={activeStage <= 2 ? '#00C978' : '#155E3F'}
                  fillOpacity={activeStage <= 2 ? '0.25' : '0.2'}
                  stroke="#00C978"
                  strokeWidth="1.5"
                />

                {/* Animated trajectory lines */}
                <path
                  d="M 218 302 L 248 294 L 205 332 L 185 195"
                  fill="none"
                  stroke="#00C978"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />

                {/* Stage markers */}
                {STAGES.map((st, idx) => {
                  const isCurrent = idx === activeStage;
                  return (
                    <g
                      key={st.num}
                      className="cursor-pointer"
                      onClick={() => setActiveStage(idx)}
                    >
                      {isCurrent && (
                        <circle
                          cx={st.cx}
                          cy={st.cy}
                          r="18"
                          fill="#00C978"
                          fillOpacity="0.22"
                        />
                      )}
                      <circle
                        cx={st.cx}
                        cy={st.cy}
                        r={isCurrent ? 8 : 5}
                        fill={isCurrent ? '#00C978' : '#F3F3E9'}
                        stroke="#061A11"
                        strokeWidth="2"
                      />
                      <text
                        x={st.cx + 12}
                        y={st.cy + 4}
                        fill={isCurrent ? '#00C978' : '#F3F3E9'}
                        fontSize="11"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        {st.city}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <p className="mt-3 text-xs text-cream/65 text-center font-mono">
                Click any stage to inspect planned expansion focus
              </p>
            </div>
          </div>

          {/* 4-Stage List */}
          <div className="lg:col-span-7 space-y-4">
            {STAGES.map((st, idx) => {
              const isSelected = idx === activeStage;
              return (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  className={`w-full text-left rounded-3xl p-6 sm:p-7 border transition-all duration-300 ${
                    isSelected
                      ? 'bg-forest text-cream border-forest shadow-lg'
                      : 'bg-cream-soft text-ink border-forest/10 hover:border-forest/35'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-sm font-bold px-2.5 py-1 rounded-md ${
                          isSelected
                            ? 'bg-emerald-zonr text-forest-deep'
                            : 'bg-forest/10 text-forest'
                        }`}
                      >
                        {st.num}
                      </span>
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl">
                        {st.num} — {st.city}
                      </h3>
                    </div>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider ${
                        isSelected ? 'text-emerald-zonr' : 'text-forest/60'
                      }`}
                    >
                      {st.phase}
                    </span>
                  </div>
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isSelected ? 'text-cream/80' : 'text-ink/75'
                    }`}
                  >
                    {st.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
