import { useMemo, useState } from 'react';
import { PRODUCT_CATALOGUE, PRODUCT_CATEGORIES } from '../data/leatherCatalogue';
import { CategoryId, PageRoute, ProductItem, QuoteBasketItem } from '../types';
import { ProductDetailModal } from './ProductDetailModal';
import { ResilientImage } from './ResilientImage';

interface ProductsViewProps {
  activeCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  basket: QuoteBasketItem[];
  onAddToBasket: (item: QuoteBasketItem) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenCataloguePdf: () => void;
}

const LEATHER_GRADES = [
  'All Grades',
  'Full-Grain Cowhide',
  'Top-Grain Leather',
  'Supple Lambskin',
  'Vegetable-Tanned Buffalo',
] as const;

export function ProductsView({
  activeCategory,
  onCategoryChange,
  basket,
  onAddToBasket,
  onNavigate,
  onOpenCataloguePdf,
}: ProductsViewProps) {
  const [selectedGrade, setSelectedGrade] = useState<string>('All Grades');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectProduct, setInspectProduct] = useState<ProductItem | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return PRODUCT_CATALOGUE.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory;
      const matchesGrade = selectedGrade === 'All Grades' || item.leatherGrade === selectedGrade;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.leatherGrade.toLowerCase().includes(q);
      return matchesCategory && matchesGrade && matchesSearch;
    });
  }, [activeCategory, selectedGrade, searchQuery]);

  const handleQuickAdd = (item: ProductItem) => {
    onAddToBasket({
      productId: item.id,
      sku: item.sku,
      name: item.name,
      categoryLabel: item.categoryLabel,
      quantity: item.moqQty,
      unitLabel: item.unitLabel,
      preferredLeather: item.leatherGrade,
      preferredColor: item.colors[0],
      brandingMethod: 'Blind Debossing',
    });
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1800);
  };

  const activeCategoryObj =
    activeCategory === 'all'
      ? null
      : PRODUCT_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <>
      {/* Editorial Catalogue Header */}
      <section className="bg-espresso text-on-espresso border-b border-dark-outline-variant py-12 sm:py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <div className="w-12 h-px bg-gold" />
            <p className="font-label text-label-md uppercase tracking-widest text-gold">
              Export Product Catalogue · Kanpur, India
            </p>
            <h1 className="font-display text-display-md-mobile lg:text-display-lg text-on-espresso text-balance">
              {activeCategoryObj ? activeCategoryObj.name : 'All Genuine Leather Collections'}
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-dark-on-surface-variant text-pretty">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Select styles across six core categories for OEM manufacturing and private-label export. Initial MOQ: 100 pieces per style, 25–30 day estimated delivery.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCataloguePdf}
              className="inline-flex items-center gap-2 border border-gold text-on-espresso bg-espresso/60 px-4 sm:px-5 py-2.5 sm:py-3 rounded-sm font-label text-xs sm:text-label-md uppercase tracking-wider hover:bg-dark-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md text-gold" aria-hidden="true">
                download
              </span>
              <span>Line Sheet PDF</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-4 sm:px-5 py-2.5 sm:py-3 rounded-sm font-label text-xs sm:text-label-md uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Proceed to Quote{basket.length > 0 ? ` (${basket.length})` : ''}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-5 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`px-4 py-2 rounded-sm font-label text-label-md uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-espresso text-on-espresso border-espresso'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
              }`}
            >
              All Collections ({PRODUCT_CATALOGUE.length})
            </button>
            {PRODUCT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-sm font-label text-label-md uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-espresso text-on-espresso border-espresso'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {cat.shortName}
                </button>
              );
            })}
          </div>

          {/* Search & Hide Grade Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <span
                className="material-symbols-outlined text-light-outline absolute left-3.5 top-1/2 -translate-y-1/2 text-title-md pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by SKU, style name, or leather..."
                aria-label="Search product catalogue"
                className="w-full pl-10 pr-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="leather-grade-filter"
                className="font-label text-label-sm uppercase tracking-wider text-light-secondary"
              >
                Leather Grade
              </label>
              <select
                id="leather-grade-filter"
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
              >
                {LEATHER_GRADES.map((grade) => (
                  <option key={grade} value={grade}>
                    {grade}
                  </option>
                ))}
              </select>
              <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                {filteredProducts.length} STYLES
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-10 sm:py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        {filteredProducts.length === 0 ? (
          <div className="border border-light-outline-variant bg-light-surface-container-low rounded-sm p-8 sm:p-12 text-center flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-4xl text-light-outline" aria-hidden="true">
              inventory_2
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              No matching styles found
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Try clearing your search or switching leather grade filters. We also manufacture custom
              bespoke designs from buyer tech packs.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                setSelectedGrade('All Grades');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 border border-light-primary text-light-primary rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer"
            >
              Reset Catalogue Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {filteredProducts.map((item) => {
              const inBasket = basket.some((b) => b.productId === item.id);
              const justAdded = recentlyAddedId === item.id;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-state-change hover:border-light-primary h-full"
                >
                  <button
                    type="button"
                    onClick={() => setInspectProduct(item)}
                    className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container-high cursor-pointer text-left"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      width={960}
                      height={720}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                    />
                  </button>

                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-body-sm">
                        <span className="font-mono text-light-secondary tabular-nums">
                          {item.sku}
                        </span>
                        <span className="font-body text-light-on-surface-variant text-right">
                          {item.leatherGrade}
                        </span>
                      </div>
                      <h2 className="mt-2 font-headline text-title-lg text-light-on-surface">
                        <button
                          type="button"
                          onClick={() => setInspectProduct(item)}
                          className="text-left hover:text-light-primary transition-colors cursor-pointer"
                        >
                          {item.name}
                        </button>
                      </h2>
                      <p className="mt-1.5 font-body text-body-sm text-light-on-surface-variant">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
                      <div className="flex items-center justify-between font-mono text-mono-md text-light-secondary tabular-nums">
                        <span>{item.moq}</span>
                        <span>{item.leadTime}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setInspectProduct(item)}
                          className="px-2.5 sm:px-3 py-2.5 border border-light-outline text-light-on-surface rounded-sm font-label text-[11px] sm:text-label-md uppercase tracking-wider hover:bg-light-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
                        >
                          View Specs
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(item)}
                          className={`px-2.5 sm:px-3 py-2.5 rounded-sm font-label text-[11px] sm:text-label-md uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                            justAdded
                              ? 'bg-whatsapp text-on-whatsapp'
                              : inBasket
                              ? 'bg-espresso text-on-espresso hover:bg-light-inverse-surface'
                              : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                          }`}
                        >
                          {justAdded ? 'Added' : inBasket ? 'Add Another' : 'Add to Quote'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Quote Basket Banner if items added */}
      {basket.length > 0 && (
        <div className="no-print bg-espresso text-on-espresso border-t border-dark-outline-variant py-3 sm:py-3.5 sticky bottom-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-gold shrink-0" aria-hidden="true">
                fact_check
              </span>
              <p className="font-body text-body-sm sm:text-body-md text-on-espresso">
                <span className="font-mono text-gold tabular-nums">{basket.length}</span>{' '}
                {basket.length === 1 ? 'style' : 'styles'} selected for B2B quotation
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Complete Quote Request</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      )}

      <ProductDetailModal
        key={inspectProduct?.id || 'closed'}
        product={inspectProduct}
        onClose={() => setInspectProduct(null)}
        onAddToQuote={onAddToBasket}
      />
    </>
  );
}
