import React from 'react';
import { CheckCircle2, Clock, Target, ArrowUpRight } from 'lucide-react';
import { LINKS } from '../data/zonrContent';

const PRODUCT_STATUS = [
  'PlatzZonr is published on Google Play.',
  'Core parking discovery workflows are developed.',
  'Reservation and booking-management workflows are in place.',
  'EV charging discovery is incorporated into the platform.',
  'A supporting web platform is available.',
  'Product development has progressed to the next stage of market building.',
];

const CURRENT_PRIORITIES = [
  'Onboarding initial parking-space partners.',
  'Approaching commercial property owners.',
  'Connecting with parking operators.',
  'Exploring EV charging infrastructure partnerships.',
  'Validating local market demand.',
  'Improving customer acquisition and platform adoption.',
];

export const ProgressSection: React.FC = () => {
  return (
    <section id="progress" className="py-24 sm:py-32 lg:py-36 bg-cream text-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-4xl space-y-5 mb-14 sm:mb-20 reveal-up">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-bold text-forest">07</span>
            <span className="h-px w-10 bg-forest/30" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-forest/70">
              WHERE WE STAND TODAY
            </span>
          </div>
          <h2 className="editorial-heading text-4xl sm:text-6xl lg:text-[4.75rem] font-extrabold text-forest">
            We have built the product.
            <br />
            <span className="text-ink/80">Now we&apos;re building the network.</span>
          </h2>
        </div>

        {/* Bold Visual Stage Banner */}
        <div className="reveal-up rounded-[2rem] bg-forest text-cream p-8 sm:p-12 mb-12 relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-zonr">
                Stage 01 · Complete
              </span>
              <p className="editorial-heading text-3xl sm:text-4xl font-extrabold">PRODUCT BUILT.</p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-zonr">
                Stage 02 · Complete
              </span>
              <p className="editorial-heading text-3xl sm:text-4xl font-extrabold">APP PUBLISHED.</p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber-300">
                Stage 03 · Active Focus
              </span>
              <p className="editorial-heading text-3xl sm:text-4xl font-extrabold text-emerald-zonr">
                NETWORK IN PROGRESS.
              </p>
            </div>
          </div>

          {/* Verified Google Play Metric Strip */}
          <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src="./app-assets/icon.png"
                alt="PlatzZonr App Icon"
                className="w-11 h-11 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm font-bold text-cream">
                  PlatzZonr on Google Play — <span className="text-emerald-zonr">50+ Downloads</span>
                </p>
                <p className="text-xs text-cream/65">
                  Verified Play Store listing count (app downloads, distinct from active users or
                  bookings).
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-zonr text-forest-deep text-xs font-bold hover:bg-cream transition-colors"
              >
                <span>Google Play Listing</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={LINKS.platform}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 text-cream text-xs font-semibold hover:bg-white/20 transition-colors"
              >
                <span>Web Platform</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Completed vs In Progress Timeline Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Completed */}
          <div className="reveal-up rounded-3xl bg-sage-soft border border-forest/15 p-7 sm:p-10">
            <div className="flex items-center justify-between mb-7">
              <h3 className="font-display font-bold text-2xl text-forest">PRODUCT STATUS</h3>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-forest text-cream">
                Completed
              </span>
            </div>
            <ul className="space-y-4">
              {PRODUCT_STATUS.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-muted shrink-0 mt-0.5" />
                  <span className="text-ink/85 text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* In Progress */}
          <div className="reveal-up rounded-3xl bg-cream-soft border border-forest/15 p-7 sm:p-10">
            <div className="flex items-center justify-between mb-7">
              <h3 className="font-display font-bold text-2xl text-forest">CURRENT PRIORITIES</h3>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                In Progress
              </span>
            </div>
            <ul className="space-y-4">
              {CURRENT_PRIORITIES.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <span className="text-ink/85 text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Milestone */}
        <div className="reveal-up rounded-3xl bg-sand border border-forest/10 p-7 sm:p-9 flex flex-col md:flex-row md:items-center gap-5">
          <div className="w-12 h-12 rounded-2xl bg-forest text-emerald-zonr flex items-center justify-center shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-forest/70">
              NEXT MILESTONE · UPCOMING
            </span>
            <p className="text-lg sm:text-xl font-bold text-forest mt-1">
              Establish a reliable initial network of parking and EV charging partners, generate
              consistent booking activity and validate the marketplace business model.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
