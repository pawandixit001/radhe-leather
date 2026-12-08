import { useEffect } from 'react';
import { ResilientImage } from './ResilientImage';

export interface LightboxPlate {
  image: string;
  alt: string;
  caption: string;
}

interface LookbookLightboxProps {
  items: LightboxPlate[];
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function LookbookLightbox({
  items,
  activeIndex,
  onSelectIndex,
  onClose,
}: LookbookLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null) return null;

  const currentItem = items[activeIndex];
  const handlePrev = () => onSelectIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onSelectIndex((activeIndex + 1) % items.length);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Atelier Lookbook Viewer"
      onClick={onClose}
    >
      <div
        className="max-w-5xl w-full bg-espresso border border-dark-outline-variant rounded-sm overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-dark-outline-variant">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="font-label text-label-sm uppercase tracking-widest text-gold truncate">
              Atelier Lookbook · Detail View
            </span>
            <span className="font-mono text-label-sm text-dark-outline tabular-nums shrink-0">
              0{activeIndex + 1} / 0{items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center text-on-espresso hover:text-gold transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-dark-surface-container-lowest overflow-hidden">
          <ResilientImage
            src={currentItem.image}
            alt={currentItem.alt}
            width={1408}
            height={792}
            loading="eager"
            className="w-full h-full object-contain"
          />

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous lookbook plate"
            className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-espresso/85 border border-dark-outline-variant text-on-espresso hover:text-gold hover:border-gold rounded-sm transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next lookbook plate"
            className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-espresso/85 border border-dark-outline-variant text-on-espresso hover:text-gold hover:border-gold rounded-sm transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>

        <div className="px-5 py-4 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            {currentItem.caption}
          </p>
          <div className="flex items-center gap-1.5">
            {items.map((plate, idx) => (
              <button
                key={plate.caption}
                type="button"
                aria-label={`View plate ${idx + 1}`}
                onClick={() => onSelectIndex(idx)}
                className={`h-1.5 rounded-sm transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-6 bg-gold' : 'w-2 bg-dark-outline-variant hover:bg-dark-outline'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
