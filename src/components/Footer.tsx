import { EXPORT_CONTACT, PRODUCT_CATEGORIES } from '../data/leatherCatalogue';
import { CategoryId, PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, options?: { sectionId?: string; category?: CategoryId }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="no-print bg-espresso text-on-espresso border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        <div className="flex flex-col gap-3">
          <span className="font-headline text-headline-md text-on-espresso">
            {EXPORT_CONTACT.company}
          </span>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Genuine leather products manufacturer and international B2B exporter based in Jajmau,
            Kanpur, Uttar Pradesh, India.
          </p>
          <p className="font-mono text-mono-md text-gold">
            Capacity: {EXPORT_CONTACT.capacityLabel}
          </p>
          <p className="font-mono text-body-sm text-dark-on-surface-variant">
            MOQ: {EXPORT_CONTACT.moq}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label text-label-md uppercase tracking-widest text-gold">
            Collections
          </h4>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
            {PRODUCT_CATEGORIES.map((category) => (
              <li key={category.id}>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { category: category.id })}
                  className="hover:text-on-espresso transition-colors duration-state-change cursor-pointer text-left"
                >
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label text-label-md uppercase tracking-widest text-gold">
            Export &amp; Capabilities
          </h4>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', { sectionId: 'about-kanpur' })}
                className="hover:text-on-espresso transition-colors duration-state-change cursor-pointer text-left"
              >
                About Kanpur Heritage
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', { sectionId: 'manufacturing' })}
                className="hover:text-on-espresso transition-colors duration-state-change cursor-pointer text-left"
              >
                Manufacturing Capabilities
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', { sectionId: 'oem-private-label' })}
                className="hover:text-on-espresso transition-colors duration-state-change cursor-pointer text-left"
              >
                OEM &amp; Private Label
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', { sectionId: 'quality-assurance' })}
                className="hover:text-on-espresso transition-colors duration-state-change cursor-pointer text-left"
              >
                Three-Step Quality Assurance
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', { sectionId: 'export-shipping' })}
                className="hover:text-on-espresso transition-colors duration-state-change cursor-pointer text-left"
              >
                Export Process &amp; Shipping
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label text-label-md uppercase tracking-widest text-gold">
            Export Desk
          </h4>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            {EXPORT_CONTACT.location}
          </p>
          <a
            href={`mailto:${EXPORT_CONTACT.email}`}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-espresso transition-colors duration-state-change"
          >
            Email: {EXPORT_CONTACT.email}
          </a>
          <a
            href={`https://wa.me/${EXPORT_CONTACT.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-on-espresso transition-colors duration-state-change"
          >
            WhatsApp: {EXPORT_CONTACT.whatsappDisplay}
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="mt-2 inline-flex items-center gap-1.5 font-label text-label-md uppercase tracking-wider text-gold hover:text-on-espresso transition-colors duration-state-change cursor-pointer self-start"
          >
            <span>Request Quotation</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>

      <div className="border-t border-dark-outline-variant pt-5 pb-20 sm:pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <p className="font-body text-body-sm text-dark-outline">
          © 2026 Radhe Leather Co. All rights reserved.
        </p>
        <p className="font-body text-body-sm text-dark-outline">
          Target Markets: USA · UK · Europe · Dubai · India
        </p>
      </div>
    </footer>
  );
}
