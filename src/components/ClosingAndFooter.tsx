import React from 'react';
import { ArrowUpRight, ArrowUp, ArrowDownRight } from 'lucide-react';
import { LINKS } from '../data/zonrContent';

export const ClosingAndFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 12 — FINAL CLOSING */}
      <section
        id="closing"
        className="relative py-28 sm:py-36 lg:py-44 bg-forest-deep text-cream bg-grid-dark overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-emerald-zonr/10 blur-3xl"
        />

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-8">
          <span className="reveal-up inline-block font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-emerald-zonr">
            THE FUTURE OF PARKING IS CONNECTED.
          </span>

          <h2 className="reveal-up editorial-heading text-5xl sm:text-7xl lg:text-[6.5rem] font-extrabold text-cream">
            Less searching.
            <br />
            <span className="text-emerald-zonr">More moving.</span>
          </h2>

          <div className="reveal-up max-w-2xl mx-auto space-y-3 text-base sm:text-xl text-cream/80 leading-relaxed">
            <p>We have built and launched PlatzZonr.</p>
            <p>
              Now, we are building the network that will connect parking spaces, drivers and EV
              charging facilities.
            </p>
            <p className="font-semibold text-cream">
              We believe smarter parking starts with better connections.
            </p>
          </div>

          <div className="reveal-up pt-2">
            <p className="font-display font-extrabold text-2xl text-cream">ZONR</p>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-zonr mt-1">
              Smart Parking. Seamless Journeys.
            </p>
          </div>

          {/* CTAs */}
          <div className="reveal-up flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href={LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-emerald-zonr text-forest-deep font-bold text-base hover:bg-cream transition-colors"
            >
              <span>Download PlatzZonr</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>

            <a
              href="#contact"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/25 text-cream font-bold text-base hover:bg-white/10 transition-colors"
            >
              <span>Partner With Us</span>
              <ArrowDownRight className="w-5 h-5 text-emerald-zonr" />
            </a>
          </div>

          <p className="reveal-up pt-6 editorial-heading text-2xl sm:text-3xl font-bold text-cream/90">
            Let&apos;s make parking simpler, together.
          </p>
        </div>
      </section>

      {/* SECTION 13 — CONTACT / FOOTER */}
      <footer id="contact" className="bg-cream text-ink border-t border-forest/15 pt-20 pb-12">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-forest/15">
            {/* Heading */}
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-forest/65">
                CONNECT WITH ZONR
              </span>
              <h2 className="editorial-heading text-4xl sm:text-6xl font-extrabold text-forest">
                Have a space?
                <br />
                Have an idea?
                <br />
                <span className="text-emerald-muted">Let&apos;s connect.</span>
              </h2>
              <p className="text-sm sm:text-base text-ink/75 max-w-md leading-relaxed">
                Explore the live PlatzZonr application, the ZONR web platform, or Wildarion
                Technologies through our official channels below.
              </p>
            </div>

            {/* Official Direct Links */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <a
                  href={LINKS.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 rounded-2xl bg-cream-soft border border-forest/15 hover:bg-forest hover:text-cream transition-all duration-300"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-60">
                      Android Application
                    </span>
                    <p className="font-display font-bold text-xl">Google Play — PlatzZonr</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={LINKS.platform}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 rounded-2xl bg-cream-soft border border-forest/15 hover:bg-forest hover:text-cream transition-all duration-300"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-60">
                      Web Platform
                    </span>
                    <p className="font-display font-bold text-xl">ZONR Platform</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={LINKS.wildarion}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 rounded-2xl bg-cream-soft border border-forest/15 hover:bg-forest hover:text-cream transition-all duration-300"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-60">
                      Parent Company
                    </span>
                    <p className="font-display font-bold text-xl">Wildarion Technologies</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal / Identity Bar */}
          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1 text-sm text-ink/75">
              <p className="font-bold text-forest">ZONR — Smart Parking. Seamless Journeys.</p>
              <p>
                Developed by Wildarion Technologies · Vellore, Tamil Nadu, India · Founder:
                Sarvesh Maran.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-forest text-cream text-xs font-bold hover:bg-forest-deep transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-emerald-zonr" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
