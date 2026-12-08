import { useState } from 'react';
import { EXPORT_CONTACT } from '../data/leatherCatalogue';
import { CategoryId, PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  basketCount: number;
  onNavigate: (route: PageRoute, options?: { sectionId?: string; category?: CategoryId }) => void;
}

export function Header({ currentRoute, basketCount, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    route: PageRoute,
    options?: { sectionId?: string; category?: CategoryId }
  ) => {
    setMobileMenuOpen(false);
    onNavigate(route, options);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="no-print bg-espresso text-on-espresso border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-4">
          <p className="font-mono text-xs sm:text-mono-md text-on-espresso tracking-wide tabular-nums leading-relaxed break-words">
            {EXPORT_CONTACT.shortLocation} · Capacity: {EXPORT_CONTACT.capacity} · MOQ:{' '}
            {EXPORT_CONTACT.moq}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <a
              href={`mailto:${EXPORT_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 font-body text-xs sm:text-body-sm text-on-espresso hover:text-gold transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span>{EXPORT_CONTACT.email}</span>
            </a>
            <a
              href={`https://wa.me/${EXPORT_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-body text-xs sm:text-body-sm text-gold hover:text-on-espresso transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp: {EXPORT_CONTACT.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Primary Navigation Header */}
      <header className="no-print sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex flex-col min-w-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary focus-visible:outline-offset-4"
          >
            <span className="font-headline text-lg sm:text-title-lg lg:text-headline-md text-light-on-surface tracking-tight truncate">
              {EXPORT_CONTACT.company}
            </span>
            <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-light-secondary truncate">
              Kanpur · Leather Export
            </span>
          </button>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-7">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`font-label text-label-md uppercase tracking-wider pb-1 cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                currentRoute === 'home'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'about-kanpur' })}
              className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('products', { category: 'all' })}
              className={`font-label text-label-md uppercase tracking-wider pb-1 cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                currentRoute === 'products'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              All Products
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'manufacturing' })}
              className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              Factory
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'oem-private-label' })}
              className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              OEM &amp; Private Label
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'quality-assurance' })}
              className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              Quality
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'export-shipping' })}
              className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              Export
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`font-label text-label-md uppercase tracking-wider pb-1 cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                currentRoute === 'contact'
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="inline-flex items-center justify-center gap-1.5 border border-light-primary text-light-primary bg-transparent px-3 py-2 sm:px-4 lg:px-5 sm:py-2.5 rounded-sm font-label text-[11px] sm:text-label-md uppercase tracking-wider sm:tracking-widest transition-colors duration-state-change ease-state-change hover:bg-light-primary hover:text-light-on-primary shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>Get Quote{basketCount > 0 ? ` (${basketCount})` : ''}</span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant rounded-sm text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-4 sm:px-6 py-4 flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="text-left py-2.5 min-h-[44px] font-label text-label-md uppercase tracking-wider text-light-on-surface hover:text-light-primary"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'about-kanpur' })}
              className="text-left py-2.5 min-h-[44px] font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('products', { category: 'all' })}
              className="text-left py-2.5 min-h-[44px] font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary"
            >
              All Products
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'manufacturing' })}
              className="text-left py-2.5 min-h-[44px] font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary"
            >
              Factory &amp; OEM
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'quality-assurance' })}
              className="text-left py-2.5 min-h-[44px] font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary"
            >
              Quality Assurance
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', { sectionId: 'export-shipping' })}
              className="text-left py-2.5 min-h-[44px] font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary"
            >
              Export &amp; Shipping
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="text-left py-2.5 min-h-[44px] font-label text-label-md uppercase tracking-wider text-light-primary"
            >
              Contact &amp; Get Quote
            </button>
          </div>
        )}
      </header>
    </>
  );
}
