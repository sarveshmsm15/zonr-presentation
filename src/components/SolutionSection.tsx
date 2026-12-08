import React from 'react';
import { Car, Building2, Zap } from 'lucide-react';

const PARTICIPANTS = [
  {
    icon: Car,
    title: 'DRIVERS',
    description: 'Discover parking options, explore facilities and request reservations.',
  },
  {
    icon: Building2,
    title: 'PARKING SPACE OWNERS',
    description: 'List available spaces and manage incoming booking requests.',
  },
  {
    icon: Zap,
    title: 'EV CHARGING OPERATORS',
    description: 'Make charging facilities and their associated pricing easier to discover.',
  },
];

export const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="py-24 sm:py-32 lg:py-36 bg-cream text-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7 space-y-5 reveal-up">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold text-forest">02</span>
              <span className="h-px w-10 bg-forest/30" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-forest/70">
                THE SOLUTION
              </span>
            </div>
            <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-forest">
              One platform.
              <br />A smarter way to move.
            </h2>
          </div>

          <div className="lg:col-span-5 reveal-up">
            <p className="text-base sm:text-lg lg:text-xl text-ink/80 leading-relaxed">
              ZONR is a smart parking and EV charging discovery platform designed to make parking
              easier for drivers while helping parking-space owners make better use of their
              available spaces.
            </p>
          </div>
        </div>

        {/* Animated Ecosystem Diagram */}
        <div className="reveal-up rounded-[2rem] bg-forest text-cream p-6 sm:p-10 lg:p-14 mb-12 shadow-xl">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-zonr">
              CONNECTED MOBILITY ECOSYSTEM
            </span>
            <span className="font-mono text-xs text-white/50 hidden sm:inline">
              THREE-SIDED DISCOVERY &amp; BOOKING
            </span>
          </div>

          <div className="relative">
            {/* Desktop SVG Animated Connections */}
            <svg
              viewBox="0 0 900 220"
              className="w-full h-auto hidden md:block"
              role="img"
              aria-label="ZONR ecosystem connecting Drivers, Parking Owners, and EV Charging Operators"
            >
              {/* Connecting animated lines */}
              <line
                x1="230"
                y1="95"
                x2="375"
                y2="95"
                stroke="#00C978"
                strokeWidth="2.5"
                className="animate-dash-flow"
              />
              <line
                x1="525"
                y1="95"
                x2="670"
                y2="95"
                stroke="#00C978"
                strokeWidth="2.5"
                className="animate-dash-flow"
              />
              <path
                d="M 450 135 L 450 168"
                stroke="#00C978"
                strokeWidth="2.5"
                className="animate-dash-flow"
              />

              {/* Drivers Node */}
              <rect x="20" y="45" width="210" height="100" rx="20" fill="#061A11" stroke="#23573E" />
              <text
                x="125"
                y="88"
                textAnchor="middle"
                fill="#00C978"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
              >
                DEMAND
              </text>
              <text
                x="125"
                y="114"
                textAnchor="middle"
                fill="#F3F3E9"
                fontSize="20"
                fontWeight="800"
              >
                DRIVERS
              </text>

              {/* Center ZONR Platform Node */}
              <rect
                x="355"
                y="32"
                width="190"
                height="110"
                rx="24"
                fill="#00C978"
              />
              <text
                x="450"
                y="78"
                textAnchor="middle"
                fill="#061A11"
                fontSize="24"
                fontWeight="800"
              >
                ZONR
              </text>
              <text
                x="450"
                y="102"
                textAnchor="middle"
                fill="#061A11"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
              >
                PLATZZONR PLATFORM
              </text>

              {/* Parking Owners Node */}
              <rect x="670" y="45" width="210" height="100" rx="20" fill="#061A11" stroke="#23573E" />
              <text
                x="775"
                y="88"
                textAnchor="middle"
                fill="#00C978"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
              >
                SUPPLY
              </text>
              <text
                x="775"
                y="114"
                textAnchor="middle"
                fill="#F3F3E9"
                fontSize="19"
                fontWeight="800"
              >
                PARKING OWNERS
              </text>

              {/* EV Charging Bottom Connected Node */}
              <rect x="315" y="168" width="270" height="46" rx="23" fill="#061A11" stroke="#00C978" strokeWidth="1.5" />
              <text
                x="450"
                y="196"
                textAnchor="middle"
                fill="#F3F3E9"
                fontSize="14"
                fontWeight="700"
                fontFamily="monospace"
              >
                ⚡ EV CHARGING FACILITIES
              </text>
            </svg>

            {/* Mobile Ecosystem Flow */}
            <div className="md:hidden flex flex-col items-center gap-3 text-center">
              <div className="w-full rounded-2xl bg-forest-deep border border-white/15 p-4">
                <span className="font-mono text-[10px] text-emerald-zonr">DEMAND</span>
                <p className="font-display font-bold text-lg">DRIVERS</p>
              </div>
              <span className="font-mono text-emerald-zonr text-sm">↕</span>
              <div className="w-full rounded-2xl bg-emerald-zonr text-forest-deep p-5">
                <p className="font-display font-extrabold text-2xl">ZONR PLATFORM</p>
                <p className="font-mono text-xs font-semibold">PlatzZonr App &amp; Web</p>
              </div>
              <span className="font-mono text-emerald-zonr text-sm">↕</span>
              <div className="w-full rounded-2xl bg-forest-deep border border-white/15 p-4">
                <span className="font-mono text-[10px] text-emerald-zonr">SUPPLY</span>
                <p className="font-display font-bold text-lg">PARKING OWNERS</p>
              </div>
              <span className="font-mono text-emerald-zonr text-sm">+</span>
              <div className="w-full rounded-full bg-forest-deep border border-emerald-zonr/50 py-3 px-4">
                <p className="font-mono text-xs font-bold">⚡ EV CHARGING FACILITIES</p>
              </div>
            </div>
          </div>
        </div>

        {/* Three Participants */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {PARTICIPANTS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="reveal-up rounded-3xl bg-cream-soft border border-forest/10 p-7 sm:p-8 hover:border-forest/30 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-sage-light text-forest flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-forest mb-3">
                  {p.title}
                </h3>
                <p className="text-ink/80 text-base leading-relaxed">{p.description}</p>
              </div>
            );
          })}
        </div>

        {/* Core Statement */}
        <div className="reveal-up rounded-3xl bg-sage-light border border-forest/10 p-8 sm:p-10 text-center">
          <p className="editorial-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-forest max-w-4xl mx-auto">
            We are connecting people who need parking with people who have parking to offer.
          </p>
        </div>
      </div>
    </section>
  );
};
