import React, { useState } from 'react';
import { Car, Building2, Zap } from 'lucide-react';

const JOURNEYS = [
  {
    id: 'drivers',
    label: 'FOR DRIVERS',
    accent: 'bg-forest text-cream',
    badge: 'bg-emerald-zonr text-forest-deep',
    icon: Car,
    steps: [
      'Open PlatzZonr.',
      'Search for a suitable parking location.',
      'Explore available parking information.',
      'Select a suitable option and request a booking.',
      'Follow the booking confirmation and arrival instructions.',
    ],
  },
  {
    id: 'owners',
    label: 'FOR PARKING OWNERS',
    accent: 'bg-cream-soft text-forest border border-forest/15',
    badge: 'bg-forest text-cream',
    icon: Building2,
    steps: [
      'Register and list an available parking space.',
      'Add relevant parking information and pricing.',
      'Receive booking requests.',
      'Review and manage bookings.',
      'Confirm arrivals using the supported booking workflow.',
    ],
  },
  {
    id: 'ev',
    label: 'FOR EV USERS',
    accent: 'bg-forest-deep text-cream border border-emerald-zonr/30',
    badge: 'bg-emerald-zonr text-forest-deep',
    icon: Zap,
    steps: [
      'Open the EV discovery experience.',
      'Explore listed charging facilities.',
      'Review available information and pricing.',
      'Choose a suitable facility.',
      "Follow the facility's charging process.",
    ],
  },
];

export const HowItWorksSection: React.FC = () => {
  const [mobileTab, setMobileTab] = useState(0);

  return (
    <section id="experience" className="py-24 sm:py-32 lg:py-36 bg-sage-light text-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl space-y-5 mb-14 sm:mb-20 reveal-up">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-bold text-forest">04</span>
            <span className="h-px w-10 bg-forest/30" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-forest/75">
              THE EXPERIENCE
            </span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-forest">
            From searching to parking.
            <br />
            Made simpler.
          </h2>
        </div>

        {/* Mobile Journey Switcher */}
        <div className="flex lg:hidden gap-2 mb-6 overflow-x-auto pb-2">
          {JOURNEYS.map((j, idx) => (
            <button
              key={j.id}
              type="button"
              onClick={() => setMobileTab(idx)}
              className={`px-4 py-2.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                mobileTab === idx
                  ? 'bg-forest text-cream'
                  : 'bg-cream-soft text-forest/70 border border-forest/15'
              }`}
            >
              {j.label}
            </button>
          ))}
        </div>

        {/* Desktop 3-Column / Mobile Active Journey */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {JOURNEYS.map((journey, jIdx) => {
            const Icon = journey.icon;
            const isVisibleOnMobile = mobileTab === jIdx;
            return (
              <div
                key={journey.id}
                className={`reveal-up rounded-[2rem] p-7 sm:p-9 transition-all duration-300 ${
                  journey.accent
                } ${isVisibleOnMobile ? 'block' : 'hidden lg:block'}`}
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.18em]">
                    {journey.label}
                  </span>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${journey.badge}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Vertical Process Timeline */}
                <ol className="relative space-y-6">
                  {journey.steps.map((step, sIdx) => (
                    <li key={sIdx} className="relative flex items-start gap-4">
                      {/* Vertical connector line */}
                      {sIdx < journey.steps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-4 top-9 bottom-[-18px] w-px bg-current opacity-20"
                        />
                      )}
                      <span
                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${journey.badge}`}
                      >
                        {sIdx + 1}
                      </span>
                      <p className="text-sm sm:text-base font-medium leading-relaxed pt-1 opacity-90">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
