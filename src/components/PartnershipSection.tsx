import React from 'react';
import { ArrowDownRight } from 'lucide-react';

const SEEKING = [
  {
    title: 'PARKING SPACE OWNERS',
    description: 'Make suitable parking spaces discoverable through ZONR.',
  },
  {
    title: 'COMMERCIAL PROPERTY OWNERS',
    description: 'Explore parking partnerships and digital booking opportunities.',
  },
  {
    title: 'PARKING OPERATORS',
    description: 'Connect existing parking operations with a digital discovery and booking platform.',
  },
  {
    title: 'EV CHARGING COMPANIES',
    description: 'Explore opportunities to connect charging facilities with the ZONR ecosystem.',
  },
  {
    title: 'STRATEGIC MENTORS',
    description: 'Help us strengthen our business model, market-entry strategy and partnerships.',
  },
  {
    title: 'EARLY-STAGE INVESTORS',
    description: 'Connect with us to explore the opportunity and discuss the next stage of growth.',
  },
];

export const PartnershipSection: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="partnership"
      className="py-24 sm:py-32 lg:py-36 bg-forest text-cream bg-grid-dark overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          <div className="lg:col-span-7 space-y-5 reveal-up">
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm font-bold text-emerald-zonr">09</span>
              <span className="h-px w-10 bg-emerald-zonr/50" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cream/70">
                BUILD WITH US
              </span>
            </div>
            <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-cream">
              The next stage is about
              <br />
              <span className="text-emerald-zonr">the right connections.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 reveal-up">
            <p className="text-base sm:text-lg text-cream/80 leading-relaxed">
              We are looking to connect with people and organisations who can help bring
              ZONR&apos;s digital platform closer to real-world parking and EV infrastructure.
            </p>
          </div>
        </div>

        {/* 6 Partnership Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {SEEKING.map((item, idx) => (
            <div
              key={item.title}
              className="reveal-up rounded-3xl bg-forest-deep/85 border border-white/10 hover:border-emerald-zonr/50 p-7 sm:p-8 transition-all duration-300"
            >
              <span className="font-mono text-xs font-bold text-emerald-zonr">
                0{idx + 1}
              </span>
              <h3 className="font-display font-bold text-xl text-cream mt-3 mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-cream/75 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Main Statement + CTA */}
        <div className="reveal-up rounded-[2rem] bg-emerald-zonr text-forest-deep p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <p className="editorial-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold max-w-3xl">
            We are looking for the people who can help turn a digital product into a connected
            real-world network.
          </p>

          <a
            href="#contact"
            onClick={scrollToContact}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-forest-deep text-cream font-bold text-base hover:bg-forest transition-colors shrink-0"
          >
            <span>Let&apos;s Build the Network</span>
            <ArrowDownRight className="w-5 h-5 text-emerald-zonr transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
