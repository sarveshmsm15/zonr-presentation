import React from 'react';
import { ArrowUpRight, MapPin, User } from 'lucide-react';
import { LINKS } from '../data/zonrContent';

export const FounderSection: React.FC = () => {
  return (
    <section id="founder" className="py-24 sm:py-32 lg:py-36 bg-cream text-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-4xl space-y-5 mb-16 sm:mb-20 reveal-up">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-bold text-forest">10</span>
            <span className="h-px w-10 bg-forest/30" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-forest/70">
              THE PEOPLE BEHIND ZONR
            </span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold text-forest">
            Built with a vision to make
            <br />
            everyday mobility simpler.
          </h2>
        </div>

        {/* Editorial Founder Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Clean Portrait Frame (dedicated slot for real founder photograph) */}
          <div className="lg:col-span-5 reveal-up">
            <div className="relative rounded-[2rem] bg-sage-light border border-forest/15 aspect-[4/4.5] flex flex-col items-center justify-center p-8 text-center overflow-hidden">
              <div className="w-24 h-24 rounded-full bg-forest/10 border border-forest/20 flex items-center justify-center mb-5 text-forest">
                <User className="w-10 h-10" />
              </div>
              <p className="font-display font-bold text-2xl text-forest">Sarvesh Maran</p>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-forest/70 mt-1">
                Founder &amp; Product Builder
              </p>
              <div className="mt-6 px-4 py-2 rounded-full bg-cream-soft border border-forest/10 text-xs font-mono text-forest/70">
                Founder Portrait · Vellore, India
              </div>
            </div>
          </div>

          {/* Bio + Company */}
          <div className="lg:col-span-7 space-y-8 reveal-up">
            <div className="space-y-3">
              <h3 className="editorial-heading text-3xl sm:text-4xl font-extrabold text-forest">
                Sarvesh Maran
              </h3>
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-emerald-muted font-bold">
                Founder and Product Builder · Wildarion Technologies
              </p>
              <div className="inline-flex items-center gap-2 text-sm text-ink/70">
                <MapPin className="w-4 h-4 text-forest" />
                <span>Vellore, Tamil Nadu, India</span>
              </div>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-ink/80 leading-relaxed max-w-2xl">
              <p>
                Sarvesh Maran is a software developer and founder focused on building
                technology-driven products that solve practical problems.
              </p>
              <p>
                Through Wildarion Technologies, he is developing ZONR to improve how people
                discover parking, how property owners make parking spaces accessible and how EV
                users discover charging facilities.
              </p>
              <p className="text-sm font-mono text-forest/75 pt-1">
                Presenters: Sarvesh Maran.m &amp; Kavusik .b
              </p>
            </div>

            {/* Company Card */}
            <div className="rounded-3xl bg-forest text-cream p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-zonr">
                  WILDARION TECHNOLOGIES
                </span>
                <p className="font-display font-bold text-xl mt-1">
                  The technology company behind ZONR.
                </p>
              </div>
              <a
                href={LINKS.wildarion}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-zonr text-forest-deep font-bold text-sm hover:bg-cream transition-colors shrink-0"
              >
                <span>Visit Wildarion</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
