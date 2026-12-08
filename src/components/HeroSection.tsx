import React from 'react';
import { ArrowDown, ArrowUpRight, Globe, Smartphone } from 'lucide-react';
import { LINKS } from '../data/zonrContent';
import { PhoneMockup } from './PhoneMockup';

export const HeroSection: React.FC = () => {
  const scrollToProblem = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#problem')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-20 sm:pt-24 bg-cream overflow-hidden flex flex-col justify-between"
    >
      {/* Main Don't Board Me Style 3-Part Canvas: Top-Left Title + Center Phone + Bottom-Right Title */}
      <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center py-6 lg:py-8 relative">
        {/* Desktop & Tablet Editorial Canvas */}
        <div className="relative w-full min-h-[540px] lg:min-h-[640px] flex flex-col lg:block justify-between gap-8">
          {/* TOP-LEFT CORNER: Oversized Display Title */}
          <div className="hero-stagger lg:absolute lg:top-4 lg:left-0 z-20 max-w-md xl:max-w-lg">
            <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-forest/75 mb-3">
              WILDARION TECHNOLOGIES PRESENTS
            </p>
            <h1 className="editorial-heading text-[4.2rem] sm:text-[5.8rem] lg:text-[6.8rem] xl:text-[8rem] text-forest leading-[0.82]">
              SMART
              <br />
              PARKING.
            </h1>
          </div>

          {/* CENTER: PlatzZonr Smartphone Mockup + Subtle Mobility Rings */}
          <div className="relative z-10 flex items-center justify-center lg:pt-2">
            <div className="relative flex items-center justify-center">
              {/* Subtle architectural mobility circles behind the phone */}
              <svg
                viewBox="0 0 460 520"
                className="pointer-events-none absolute w-[360px] sm:w-[440px] lg:w-[500px] h-auto opacity-80"
                aria-hidden="true"
              >
                <circle
                  cx="230"
                  cy="260"
                  r="210"
                  fill="none"
                  stroke="#0A291B"
                  strokeOpacity="0.08"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="230"
                  cy="260"
                  r="160"
                  fill="#DCECE3"
                  fillOpacity="0.45"
                />
                <path
                  d="M20 150 Q 120 110, 230 220 T 440 340"
                  fill="none"
                  stroke="#00C978"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />
              </svg>

              <div className="hero-phone relative z-10">
                <PhoneMockup
                  src="./app-assets/screen-01.png"
                  alt="PlatzZonr Android app showing map-based parking discovery"
                />
              </div>
            </div>
          </div>

          {/* RIGHT-BOTTOM CORNER: Supporting Text + Oversized Display Title */}
          <div className="hero-stagger lg:absolute lg:bottom-4 lg:right-0 z-20 flex flex-col items-start lg:items-end text-left lg:text-right max-w-md xl:max-w-lg ml-auto">
            <p className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.1em] text-forest/80 max-w-[260px] mb-3 leading-snug">
              ZONR brings parking discovery, reservations and EV charging discovery into one
              connected platform.
            </p>
            <h2 className="editorial-heading text-[4.2rem] sm:text-[5.8rem] lg:text-[6.8rem] xl:text-[8rem] text-forest leading-[0.82]">
              SEAMLESS
              <br />
              <span className="text-emerald-muted">JOURNEYS.</span>
            </h2>
          </div>

          {/* BOTTOM-LEFT CORNER: Action Pills & Circular Quick Links (like DBM bottom-left circles) */}
          <div className="hero-stagger lg:absolute lg:bottom-4 lg:left-0 z-20 flex flex-col items-start gap-3.5 max-w-[360px]">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#problem"
                onClick={scrollToProblem}
                className="zonr-pill-btn inline-flex items-center px-6 py-3.5 rounded-full bg-forest text-cream font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-forest-deep shadow-lg shadow-forest/15"
              >
                <span className="dot-left h-2 rounded-full bg-emerald-zonr inline-block" />
                <span>Explore ZONR</span>
                <span className="dot-right h-2 rounded-full bg-emerald-zonr inline-block" />
              </a>

              <a
                href={LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="zonr-pill-btn inline-flex items-center px-6 py-3.5 rounded-full bg-cream-soft border-2 border-forest text-forest font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-emerald-zonr hover:border-emerald-zonr hover:text-forest-deep"
              >
                <span className="dot-left h-2 rounded-full bg-forest-deep inline-block" />
                <span>Download the App</span>
                <span className="dot-right h-2 rounded-full bg-forest inline-block" />
              </a>
            </div>

            {/* 3 Circular Quick-Access Badges matching DBM bottom-left */}
            <div className="flex items-center gap-3">
              <a
                href={LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                title="PlatzZonr on Google Play"
                className="w-10 h-10 rounded-full bg-forest text-cream hover:bg-emerald-zonr hover:text-forest-deep flex items-center justify-center transition-all hover:scale-110"
              >
                <Smartphone className="w-4 h-4" />
              </a>
              <a
                href={LINKS.platform}
                target="_blank"
                rel="noopener noreferrer"
                title="ZONR Web Platform"
                className="w-10 h-10 rounded-full bg-forest text-cream hover:bg-emerald-zonr hover:text-forest-deep flex items-center justify-center transition-all hover:scale-110"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#problem"
                onClick={scrollToProblem}
                title="Scroll to Story"
                className="w-10 h-10 rounded-full bg-forest text-cream hover:bg-emerald-zonr hover:text-forest-deep flex items-center justify-center transition-all hover:scale-110"
              >
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-forest/70">
              Product Built · Published · Building Network
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Marquee Strip */}
      <div className="border-y border-forest/10 bg-forest text-cream py-3 overflow-hidden relative z-10">
        <div className="animate-marquee flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em]">
          {Array.from({ length: 6 }).map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-emerald-zonr font-semibold">ZONR · PLATZZONR</span>
              <span className="text-white/40">/</span>
              <span>PRODUCT BUILT</span>
              <span className="text-white/40">/</span>
              <span>PRODUCT LAUNCHED</span>
              <span className="text-white/40">/</span>
              <span>NOW BUILDING THE NETWORK</span>
              <span className="text-white/40">/</span>
              <span>SMART PARKING · SEAMLESS JOURNEYS</span>
              <span className="text-white/40">/</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
