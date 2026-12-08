import { useState } from 'react';
import { ProductItem, QuoteBasketItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToQuote: (item: QuoteBasketItem) => void;
}

const BRANDING_METHODS = [
  'Blind Debossing',
  'Gold / Silver Foil Stamping',
  'Custom Metal Nameplate',
  'Woven Label & Hangtag Only',
];

export function ProductDetailModal({
  product,
  onClose,
  onAddToQuote,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedBranding, setSelectedBranding] = useState<string>(BRANDING_METHODS[0]);
  const [quantity, setQuantity] = useState<number>(100);

  if (!product) return null;

  const activeColor = selectedColor || product.colors[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToQuote({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      categoryLabel: product.categoryLabel,
      quantity: Math.max(product.moqQty, quantity),
      unitLabel: product.unitLabel,
      preferredLeather: product.leatherGrade,
      preferredColor: activeColor,
      brandingMethod: selectedBranding,
    });
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-espresso/80 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface text-light-on-surface border border-light-outline-variant rounded-sm max-w-4xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Visual & Specs */}
        <div className="lg:col-span-5 bg-light-surface-container-low border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col">
          <div className="aspect-[4/3] w-full bg-light-surface-container-high overflow-hidden">
            <ResilientImage
              src={product.image}
              alt={product.imageAlt}
              width={960}
              height={720}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4 sm:p-6 space-y-4 text-body-sm">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-2">
              <span className="font-mono text-light-primary tabular-nums">{product.sku}</span>
              <span className="font-mono text-light-secondary tabular-nums">{product.moq}</span>
            </div>
            <dl className="space-y-2.5">
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                  Leather Specification
                </dt>
                <dd className="text-light-on-surface mt-0.5">
                  {product.leatherGrade} · {product.thickness}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                  Dimensions / Sizing
                </dt>
                <dd className="text-light-on-surface mt-0.5">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                  Hardware &amp; Lining
                </dt>
                <dd className="text-light-on-surface mt-0.5">
                  {product.hardware} · {product.lining}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                  Export Packing
                </dt>
                <dd className="text-light-on-surface-variant mt-0.5">{product.packingSpec}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: OEM Configuration & Add to Quote */}
        <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  {product.categoryLabel}
                </p>
                <h2
                  id="product-modal-title"
                  className="font-headline text-headline-md lg:text-headline-lg text-light-on-surface mt-1"
                >
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product specification"
                className="w-10 h-10 inline-flex items-center justify-center border border-light-outline-variant rounded-sm text-light-on-surface-variant hover:text-light-on-surface cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant mt-3">
              {product.summary}
            </p>

            <div className="mt-5 pt-5 border-t border-light-outline-variant">
              <p className="font-label text-label-sm uppercase tracking-wider text-light-secondary mb-2">
                Available OEM Customisations
              </p>
              <p className="font-body text-body-sm text-light-on-surface">
                {product.oemOptions.join(' · ')}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-2">
                  Target Hide Colour
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const active = activeColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`px-3.5 py-2 rounded-sm font-body text-body-sm border transition-colors cursor-pointer ${
                          active
                            ? 'bg-espresso text-on-espresso border-espresso'
                            : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-branding"
                    className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-2"
                  >
                    Private-Label Branding
                  </label>
                  <select
                    id="modal-branding"
                    value={selectedBranding}
                    onChange={(e) => setSelectedBranding(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  >
                    {BRANDING_METHODS.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-quantity"
                    className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-2"
                  >
                    Estimated Order Qty ({product.unitLabel})
                  </label>
                  <input
                    id="modal-quantity"
                    type="number"
                    min={product.moqQty}
                    step={50}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value) || product.moqQty)}
                    className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-body-sm text-light-secondary tabular-nums">
                  Lead Time: {product.leadTime}
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <span>Add to Quote Inquiry</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    add_shopping_cart
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
