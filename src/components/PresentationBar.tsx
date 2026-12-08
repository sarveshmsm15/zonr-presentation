import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PRESENTATION_SECTIONS } from '../data/zonrContent';

interface PresentationBarProps {
  isActive: boolean;
  currentIndex: number;
  onNavigate: (index: number) => void;
  onExit: () => void;
}

export const PresentationBar: React.FC<PresentationBarProps> = ({
  isActive,
  currentIndex,
  onNavigate,
  onExit,
}) => {
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        onNavigate(Math.min(currentIndex + 1, PRESENTATION_SECTIONS.length - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        onNavigate(Math.max(currentIndex - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, currentIndex, onNavigate, onExit]);

  if (!isActive) return null;

  const current = PRESENTATION_SECTIONS[currentIndex] || PRESENTATION_SECTIONS[0];
  const progress = ((currentIndex + 1) / PRESENTATION_SECTIONS.length) * 100;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-2xl">
      <div className="bg-forest-deep/95 backdrop-blur-xl text-cream border border-white/15 rounded-2xl shadow-2xl px-4 py-3 flex items-center justify-between gap-4">
        {/* Section info */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-semibold px-2 py-1 rounded-md bg-emerald-zonr/20 text-emerald-zonr shrink-0">
            {String(currentIndex + 1).padStart(2, '0')} / {PRESENTATION_SECTIONS.length}
          </span>
          <div className="truncate">
            <p className="text-xs sm:text-sm font-semibold truncate">{current.title}</p>
          </div>
        </div>

        {/* Navigation controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(Math.max(currentIndex - 1, 0))}
            disabled={currentIndex === 0}
            aria-label="Previous section"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigate(Math.min(currentIndex + 1, PRESENTATION_SECTIONS.length - 1))
            }
            disabled={currentIndex === PRESENTATION_SECTIONS.length - 1}
            aria-label="Next section"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <div className="w-px h-5 bg-white/15 mx-1" />
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-red-500/20 hover:text-red-200 text-xs font-semibold transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </div>

      {/* Minimal progress bar */}
      <div className="mt-1.5 mx-4 h-1 rounded-full bg-forest-deep/40 overflow-hidden">
        <div
          className="h-full bg-emerald-zonr transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
