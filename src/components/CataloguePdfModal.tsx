import { EXPORT_CONTACT, PRODUCT_CATALOGUE, PRODUCT_CATEGORIES } from '../data/leatherCatalogue';

interface CataloguePdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: () => void;
}

export function CataloguePdfModal({ isOpen, onClose, onRequestQuote }: CataloguePdfModalProps) {
  if (!isOpen) return null;

  const handleDownloadTextBrochure = () => {
    const lines: string[] = [
      '========================================================================',
      'RADHE LEATHER CO. — B2B EXPORT PRODUCT CATALOGUE & LINE SHEET (2026)',
      '========================================================================',
      `Factory & Export Desk: ${EXPORT_CONTACT.location}`,
      `Production Capacity  : ${EXPORT_CONTACT.capacity} (${EXPORT_CONTACT.capacityLabel})`,
      `Minimum Order        : MOQ: ${EXPORT_CONTACT.moq}`,
      `Estimated Lead Time  : ${EXPORT_CONTACT.delivery} (Air & Sea Freight)`,
      `Target Export Markets: ${EXPORT_CONTACT.markets} & Pan-India`,
      `Email                : ${EXPORT_CONTACT.email}`,
      `WhatsApp             : ${EXPORT_CONTACT.whatsappDisplay}`,
      '',
      '------------------------------------------------------------------------',
      'SIX GENUINE LEATHER COLLECTIONS',
      '------------------------------------------------------------------------',
      '',
    ];

    PRODUCT_CATEGORIES.forEach((cat) => {
      lines.push(`[${cat.name.toUpperCase()}] — ${cat.moqLabel}`);
      lines.push(cat.description);
      lines.push('');
      const items = PRODUCT_CATALOGUE.filter((p) => p.categoryId === cat.id);
      items.forEach((item) => {
        lines.push(`  • ${item.sku} | ${item.name}`);
        lines.push(`    Material  : ${item.leatherGrade} (${item.thickness})`);
        lines.push(`    Dimensions: ${item.dimensions}`);
        lines.push(`    Hardware  : ${item.hardware}`);
        lines.push(`    OEM       : ${item.oemOptions.join(', ')}`);
        lines.push(`    MOQ       : ${item.moq} | Dispatch: ${item.leadTime}`);
        lines.push('');
      });
    });

    lines.push('------------------------------------------------------------------------');
    lines.push('OEM, QUALITY ASSURANCE & EXPORT TERMS');
    lines.push('------------------------------------------------------------------------');
    lines.push('• Private Label: Blind debossing, gold/silver foil stamping, custom hardware, dust bags, rigid boxes.');
    lines.push('• Three-Step QA: Pre-cutting hide verification, in-line stitch tension, pre-dispatch carton audit.');
    lines.push('• Payment Terms: Confirmed via formal Proforma Invoice (Wire Transfer T/T or Letter of Credit).');

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Radhe-Leather-Co-Export-Catalogue-2026.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/80 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalogue-modal-title"
    >
      <div className="bg-light-surface text-light-on-surface border border-light-outline-variant rounded-sm max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="no-print bg-espresso text-on-espresso px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 border-b border-dark-outline-variant">
          <div className="min-w-0">
            <p className="font-label text-label-sm uppercase tracking-widest text-gold">
              Export Line Sheet · 2026 Edition
            </p>
            <h2 id="catalogue-modal-title" className="font-headline text-title-lg sm:text-headline-md text-on-espresso">
              Radhe Leather Co. — B2B Product Catalogue
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close catalogue preview"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center border border-dark-outline-variant rounded-sm text-on-espresso hover:text-gold transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Printable / Previewable Body */}
        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto flex-1 space-y-6 sm:space-y-8">
          <div className="border-b border-light-outline-variant pb-5 sm:pb-6 flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-display text-headline-md sm:text-headline-lg text-light-on-surface">
                {EXPORT_CONTACT.company}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1 break-words">
                {EXPORT_CONTACT.location} · {EXPORT_CONTACT.email} · WhatsApp {EXPORT_CONTACT.whatsappDisplay}
              </p>
            </div>
            <div className="font-mono text-mono-md text-light-secondary tabular-nums text-left sm:text-right">
              <div>Capacity: {EXPORT_CONTACT.capacity}</div>
              <div>MOQ: {EXPORT_CONTACT.moq} · Lead Time: {EXPORT_CONTACT.delivery}</div>
            </div>
          </div>

          <div className="space-y-5 sm:space-y-6">
            {PRODUCT_CATEGORIES.map((category) => {
              const items = PRODUCT_CATALOGUE.filter((item) => item.categoryId === category.id);
              return (
                <div key={category.id} className="border border-light-outline-variant rounded-sm p-4 sm:p-5 bg-light-surface-container-low">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-light-outline-variant">
                    <h4 className="font-headline text-title-lg text-light-on-surface">
                      {category.name}
                    </h4>
                    <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                      {category.moqLabel}
                    </span>
                  </div>
                  <div className="mt-4 divide-y divide-light-outline-variant">
                    {items.map((item) => (
                      <div key={item.id} className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2 text-body-sm">
                        <div className="md:col-span-3 font-mono text-light-primary tabular-nums">
                          {item.sku}
                        </div>
                        <div className="md:col-span-4 font-title font-semibold text-light-on-surface">
                          {item.name}
                        </div>
                        <div className="md:col-span-3 text-light-on-surface-variant">
                          {item.leatherGrade}
                        </div>
                        <div className="md:col-span-2 font-mono text-light-secondary md:text-right tabular-nums">
                          {item.dimensions.split('·')[0]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="no-print bg-light-surface-container px-4 sm:px-6 py-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Custom specifications, leather swatches, and FOB/CIF quotes available upon request.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleDownloadTextBrochure}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 border border-light-outline text-light-on-surface bg-light-surface-container-lowest px-4 py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-surface-container-high transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                description
              </span>
              <span>Download Spec Sheet</span>
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                print
              </span>
              <span>Save / Print PDF</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-espresso text-on-espresso px-5 py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-inverse-surface transition-colors cursor-pointer"
            >
              <span>Request Custom Quote</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
