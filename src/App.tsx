import { useEffect, useState } from 'react';
import { CataloguePdfModal } from './components/CataloguePdfModal';
import { ContactQuoteView } from './components/ContactQuoteView';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView, StandardTab } from './components/HomeView';
import { LookbookLightbox } from './components/LookbookLightbox';
import { ProductsView } from './components/ProductsView';
import { LOOKBOOK_ITEMS } from './data/leatherCatalogue';
import { CategoryId, PageRoute, QuoteBasketItem, SubmittedQuote } from './types';

const STORAGE_BASKET_KEY = 'radhe_leather_quote_basket_v1';
const STORAGE_QUOTES_KEY = 'radhe_leather_submitted_quotes_v1';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeStandardTab, setActiveStandardTab] = useState<StandardTab>('quality');
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [cataloguePdfOpen, setCataloguePdfOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [basket, setBasket] = useState<QuoteBasketItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BASKET_KEY);
      return saved ? (JSON.parse(saved) as QuoteBasketItem[]) : [];
    } catch {
      return [];
    }
  });

  const [submittedQuotes, setSubmittedQuotes] = useState<SubmittedQuote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_QUOTES_KEY);
      return saved ? (JSON.parse(saved) as SubmittedQuote[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BASKET_KEY, JSON.stringify(basket));
    } catch {
      // ignore storage quota errors
    }
  }, [basket]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_QUOTES_KEY, JSON.stringify(submittedQuotes));
    } catch {
      // ignore storage quota errors
    }
  }, [submittedQuotes]);

  useEffect(() => {
    if (route === 'home' && pendingSectionId) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setPendingSectionId(null);
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [route, pendingSectionId]);

  const handleNavigate = (
    nextRoute: PageRoute,
    options?: { sectionId?: string; category?: CategoryId }
  ) => {
    if (options?.category) {
      setActiveCategory(options.category);
    }

    if (nextRoute === 'home' && options?.sectionId) {
      let targetScrollId = options.sectionId;
      if (options.sectionId === 'oem-private-label') {
        setActiveStandardTab('oem');
        targetScrollId = 'standards-showcase';
      } else if (options.sectionId === 'quality-assurance') {
        setActiveStandardTab('quality');
        targetScrollId = 'standards-showcase';
      } else if (options.sectionId === 'export-shipping') {
        setActiveStandardTab('export');
        targetScrollId = 'standards-showcase';
      }
      setRoute('home');
      setPendingSectionId(targetScrollId);
      return;
    }

    setPendingSectionId(null);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBasket = (item: QuoteBasketItem) => {
    setBasket((prev) => {
      const existingIndex = prev.findIndex(
        (b) =>
          b.productId === item.productId &&
          b.preferredColor === item.preferredColor &&
          b.brandingMethod === item.brandingMethod
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + item.quantity,
        };
        return updated;
      }
      return [...prev, item];
    });
  };

  const handleRemoveBasketItem = (index: number) => {
    setBasket((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpdateBasketQty = (index: number, quantity: number) => {
    setBasket((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity } : item))
    );
  };

  const handleClearBasket = () => {
    setBasket([]);
  };

  const handleQuoteSubmitted = (quote: SubmittedQuote) => {
    setSubmittedQuotes((prev) => [quote, ...prev].slice(0, 10));
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentRoute={route}
        basketCount={basket.length}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 flex flex-col">
        {route === 'home' && (
          <HomeView
            activeStandardTab={activeStandardTab}
            onStandardTabChange={setActiveStandardTab}
            onNavigate={handleNavigate}
            onOpenCataloguePdf={() => setCataloguePdfOpen(true)}
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        )}

        {route === 'products' && (
          <ProductsView
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            basket={basket}
            onAddToBasket={handleAddToBasket}
            onNavigate={(nextRoute) => handleNavigate(nextRoute)}
            onOpenCataloguePdf={() => setCataloguePdfOpen(true)}
          />
        )}

        {route === 'contact' && (
          <ContactQuoteView
            basket={basket}
            onRemoveBasketItem={handleRemoveBasketItem}
            onUpdateBasketQty={handleUpdateBasketQty}
            onClearBasket={handleClearBasket}
            submittedQuotes={submittedQuotes}
            onQuoteSubmitted={handleQuoteSubmitted}
            onNavigate={(nextRoute) => handleNavigate(nextRoute)}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CataloguePdfModal
        isOpen={cataloguePdfOpen}
        onClose={() => setCataloguePdfOpen(false)}
        onRequestQuote={() => handleNavigate('contact')}
      />

      <LookbookLightbox
        items={LOOKBOOK_ITEMS}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />

      <FloatingWhatsAppButton
        offsetForStickyBar={route === 'products' && basket.length > 0}
      />
    </div>
  );
}
