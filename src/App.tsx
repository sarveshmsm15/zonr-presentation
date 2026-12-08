import React, { useEffect, useState, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { PRESENTATION_SECTIONS } from './data/zonrContent';
import { Navbar } from './components/Navbar';
import { PresentationBar } from './components/PresentationBar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { ProductSection } from './components/ProductSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MarketplaceSection } from './components/MarketplaceSection';
import { BusinessModelSection } from './components/BusinessModelSection';
import { ProgressSection } from './components/ProgressSection';
import { MarketEntrySection } from './components/MarketEntrySection';
import { PartnershipSection } from './components/PartnershipSection';
import { FounderSection } from './components/FounderSection';
import { ClosingAndFooter } from './components/ClosingAndFooter';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [presentationIndex, setPresentationIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling + GSAP ScrollTrigger animations
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Hero entrance animations
      const ctx = gsap.context(() => {
        gsap.from('.hero-stagger', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-phone', {
          y: 45,
          opacity: 0,
          duration: 1.0,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // Scroll-triggered reveals
        gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });

      return () => {
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    }
  }, []);

  // Track active section & scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress((window.scrollY / docHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);
            const idx = PRESENTATION_SECTIONS.findIndex((s) => s.id === id);
            if (idx !== -1) {
              setPresentationIndex(idx);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );

    PRESENTATION_SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const navigateToSection = useCallback((index: number) => {
    const section = PRESENTATION_SECTIONS[index];
    if (!section) return;
    setPresentationIndex(index);
    const el = document.getElementById(section.id);
    if (el) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 0.9 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const startPresentation = useCallback(() => {
    setIsPresentationMode(true);
    const currentIdx = PRESENTATION_SECTIONS.findIndex((s) => s.id === activeSection);
    if (currentIdx !== -1) setPresentationIndex(currentIdx);
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
        // Fullscreen may be blocked by browser policy; Presentation Mode UI still activates cleanly
      });
    }
  }, [activeSection]);

  const exitPresentation = useCallback(() => {
    setIsPresentationMode(false);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  // Sync Escape / fullscreen exit
  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && isPresentationMode) {
        setIsPresentationMode(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, [isPresentationMode]);

  return (
    <div className="min-h-screen bg-cream text-ink relative">
      {/* Minimal Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[3px] bg-emerald-zonr z-50 transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar
        activeSection={activeSection}
        onStartPresentation={startPresentation}
        isPresentationMode={isPresentationMode}
      />

      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ProductSection />
        <HowItWorksSection />
        <MarketplaceSection />
        <BusinessModelSection />
        <ProgressSection />
        <MarketEntrySection />
        <PartnershipSection />
        <FounderSection />
        <ClosingAndFooter />
      </main>

      <PresentationBar
        isActive={isPresentationMode}
        currentIndex={presentationIndex}
        onNavigate={navigateToSection}
        onExit={exitPresentation}
      />
    </div>
  );
}

export default App;
