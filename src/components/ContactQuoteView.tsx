import { useState } from 'react';
import { EXPORT_CONTACT, PRODUCT_CATEGORIES } from '../data/leatherCatalogue';
import { PageRoute, QuoteBasketItem, SubmittedQuote } from '../types';

interface ContactQuoteViewProps {
  basket: QuoteBasketItem[];
  onRemoveBasketItem: (index: number) => void;
  onUpdateBasketQty: (index: number, quantity: number) => void;
  onClearBasket: () => void;
  submittedQuotes: SubmittedQuote[];
  onQuoteSubmitted: (quote: SubmittedQuote) => void;
  onNavigate: (route: PageRoute) => void;
}

const OEM_CHECKBOXES = [
  'Blind Logo Debossing',
  'Gold / Silver Foil Stamping',
  'Custom Brass / Gunmetal Hardware',
  'Custom Woven Labels & Hangtags',
  'Branded Dust Bags / Rigid Gift Boxes',
  'Sample Development Prior to Bulk',
];

export function ContactQuoteView({
  basket,
  onRemoveBasketItem,
  onUpdateBasketQty,
  onClearBasket,
  submittedQuotes,
  onQuoteSubmitted,
  onNavigate,
}: ContactQuoteViewProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [targetMarket, setTargetMarket] = useState('USA');
  const [freightMode, setFreightMode] = useState('Air Freight (Urgent / Small Batch)');
  const [category, setCategory] = useState(
    basket.length > 0 ? basket[0].categoryLabel : 'Leather Handbags'
  );
  const [estimatedQuantity, setEstimatedQuantity] = useState('100–300 pcs');
  const [leatherPreference, setLeatherPreference] = useState('Full-Grain Cowhide');
  const [oemRequirements, setOemRequirements] = useState<string[]>([
    'Blind Logo Debossing',
    'Branded Dust Bags / Rigid Gift Boxes',
  ]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestQuote, setLatestQuote] = useState<SubmittedQuote | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const buildQuoteSummaryText = (q: SubmittedQuote) => {
    const itemsText =
      q.basketItems.length > 0
        ? `\nSelected Styles:\n${q.basketItems
            .map(
              (item) =>
                `- ${item.sku} ${item.name} (${item.quantity} ${item.unitLabel}, ${item.preferredColor}, ${item.brandingMethod})`
            )
            .join('\n')}`
        : '';
    return [
      `Radhe Leather Co. — B2B Inquiry (${q.referenceId})`,
      `Company: ${q.companyName} | Contact: ${q.contactName}`,
      `Market: ${q.targetMarket} | Freight: ${q.freightMode}`,
      `Category: ${q.category} | Leather: ${q.leatherPreference} | Volume: ${q.estimatedQuantity}`,
      q.oemRequirements.length > 0 ? `OEM: ${q.oemRequirements.join(', ')}` : '',
      itemsText,
      q.notes ? `Notes: ${q.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopySummary = async (q: SubmittedQuote) => {
    try {
      await navigator.clipboard.writeText(buildQuoteSummaryText(q));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const toggleOemOption = (option: string) => {
    setOemRequirements((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!companyName.trim() || !contactName.trim()) {
      setErrorMsg('Please provide your company name and primary contact name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid business email address for quotation delivery.');
      return;
    }

    if (!phone.trim() || phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number with country code.');
      return;
    }

    const refId = `RLC-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const quoteRecord: SubmittedQuote = {
      referenceId: refId,
      submittedAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      targetMarket,
      freightMode,
      estimatedQuantity,
      category,
      leatherPreference,
      oemRequirements,
      notes: notes.trim(),
      basketItems: [...basket],
    };

    setLatestQuote(quoteRecord);
    onQuoteSubmitted(quoteRecord);
    onClearBasket();
  };

  return (
    <>
      {/* Editorial Header */}
      <section className="bg-espresso text-on-espresso border-b border-dark-outline-variant py-12 sm:py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <div className="w-12 h-px bg-gold" />
            <p className="font-label text-label-md uppercase tracking-widest text-gold">
              Kanpur Export Desk · Direct B2B Quotation
            </p>
            <h1 className="font-display text-display-md-mobile lg:text-display-lg text-on-espresso text-balance">
              Request B2B Manufacturing Quote
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-dark-on-surface-variant text-pretty">
              Share your target styles, leather grade, private-label embossing details, and
              destination port. Our Jajmau export desk responds directly with unit pricing, sample
              terms, and lead time confirmation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Grid */}
      <section className="py-10 sm:py-12 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Quote Form or Confirmation */}
          <div className="lg:col-span-7 space-y-8">
            {latestQuote ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 lg:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-5">
                  <div>
                    <p className="font-label text-label-md uppercase tracking-widest text-whatsapp">
                      Quotation Request Logged
                    </p>
                    <h2 className="font-headline text-headline-lg text-light-on-surface mt-1">
                      Inquiry Reference: {latestQuote.referenceId}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      Prepared for {latestQuote.contactName} · {latestQuote.companyName}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-3xl text-whatsapp" aria-hidden="true">
                    verified
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-sm bg-light-surface-container-low p-5 border border-light-outline-variant rounded-sm">
                  <div>
                    <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                      Destination Market
                    </span>
                    <p className="font-title font-semibold text-light-on-surface mt-0.5">
                      {latestQuote.targetMarket}
                    </p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                      Freight Preference
                    </span>
                    <p className="font-title font-semibold text-light-on-surface mt-0.5">
                      {latestQuote.freightMode}
                    </p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                      Primary Category &amp; Grade
                    </span>
                    <p className="font-title font-semibold text-light-on-surface mt-0.5">
                      {latestQuote.category} · {latestQuote.leatherPreference}
                    </p>
                  </div>
                  <div>
                    <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                      Estimated Volume
                    </span>
                    <p className="font-mono text-light-on-surface mt-0.5 tabular-nums">
                      {latestQuote.estimatedQuantity}
                    </p>
                  </div>
                </div>

                {latestQuote.basketItems.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="font-label text-label-md uppercase tracking-wider text-light-secondary">
                      Selected Catalogue Styles ({latestQuote.basketItems.length})
                    </h3>
                    <div className="border border-light-outline-variant rounded-sm divide-y divide-light-outline-variant">
                      {latestQuote.basketItems.map((item, idx) => (
                        <div
                          key={`${item.sku}-${idx}`}
                          className="p-3.5 flex flex-wrap items-center justify-between gap-2 text-body-sm"
                        >
                          <div>
                            <span className="font-mono text-light-primary mr-2">{item.sku}</span>
                            <span className="font-semibold text-light-on-surface">{item.name}</span>
                            <div className="text-light-on-surface-variant text-xs mt-0.5">
                              {item.preferredColor} · {item.brandingMethod}
                            </div>
                          </div>
                          <span className="font-mono text-light-secondary tabular-nums">
                            {item.quantity} {item.unitLabel}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <p className="font-body text-body-md text-light-on-surface-variant">
                  Our export desk in Jajmau, Kanpur will review your specifications and reply to{' '}
                  <strong className="text-light-on-surface">{latestQuote.email}</strong> with
                  proforma pricing, sample timeline, and leather swatch availability.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/${EXPORT_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                      buildQuoteSummaryText(latestQuote)
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp rounded-sm font-label text-label-md uppercase tracking-wider transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopySummary(latestQuote)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-light-outline text-light-on-surface rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-surface-container-high transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {copiedSummary ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedSummary ? 'Summary Copied' : 'Copy Summary'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLatestQuote(null)}
                    className="px-5 py-3 bg-light-primary text-light-on-primary rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer text-center"
                  >
                    Submit Another Inquiry
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="px-5 py-3 border border-light-outline text-light-on-surface rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-surface-container-high transition-colors cursor-pointer text-center"
                  >
                    Browse Collections
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-4 sm:p-6 lg:p-8 space-y-6"
              >
                <div className="border-b border-light-outline-variant pb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      B2B Sourcing &amp; OEM Specification Form
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      Initial MOQ: 100 pcs/pairs per style · Estimated production lead time: 25–30 days
                    </p>
                  </div>
                </div>

                {/* Pre-selected Basket Items */}
                {basket.length > 0 && (
                  <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md uppercase tracking-wider text-light-secondary">
                        Selected Catalogue Styles ({basket.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('products')}
                        className="font-label text-label-sm uppercase tracking-wider text-light-primary hover:underline cursor-pointer"
                      >
                        + Add More Styles
                      </button>
                    </div>
                    <div className="divide-y divide-light-outline-variant">
                      {basket.map((item, idx) => (
                        <div
                          key={`${item.productId}-${idx}`}
                          className="py-3 first:pt-1 last:pb-1 flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="font-title font-semibold text-body-md text-light-on-surface">
                              <span className="font-mono text-body-sm text-light-primary mr-2">
                                {item.sku}
                              </span>
                              {item.name}
                            </div>
                            <div className="font-body text-body-sm text-light-on-surface-variant">
                              {item.preferredLeather} · {item.preferredColor} · {item.brandingMethod}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <input
                              type="number"
                              min={100}
                              step={50}
                              aria-label={`Quantity for ${item.name}`}
                              value={item.quantity}
                              onChange={(e) =>
                                onUpdateBasketQty(idx, Math.max(100, Number(e.target.value) || 100))
                              }
                              className="w-24 px-2.5 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-mono text-body-sm tabular-nums"
                            />
                            <span className="font-mono text-body-sm text-light-secondary">
                              {item.unitLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveBasketItem(idx)}
                              aria-label={`Remove ${item.name}`}
                              className="w-10 h-10 inline-flex items-center justify-center text-light-outline hover:text-light-error cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                                delete
                              </span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="bg-light-error-container text-light-on-error-container px-4 py-3 rounded-sm font-body text-body-sm flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      error
                    </span>
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                    >
                      Company / Brand Name *
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Mercer Goods Ltd."
                      className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-contact"
                      className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                    >
                      Contact Person *
                    </label>
                    <input
                      id="quote-contact"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name & role"
                      className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sourcing@company.com"
                      className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                    >
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 / +44 / +971 / +91 ..."
                      className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-market"
                      className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                    >
                      Destination Market
                    </label>
                    <select
                      id="quote-market"
                      value={targetMarket}
                      onChange={(e) => setTargetMarket(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value="USA">USA</option>
                      <option value="UK">United Kingdom</option>
                      <option value="Europe">Europe (EU)</option>
                      <option value="Dubai / UAE">Dubai / UAE</option>
                      <option value="India">India (Bulk / Corporate)</option>
                      <option value="Other International">Other International Market</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="quote-freight"
                      className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                    >
                      Preferred Freight Mode
                    </label>
                    <select
                      id="quote-freight"
                      value={freightMode}
                      onChange={(e) => setFreightMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value="Air Freight (Urgent / Small Batch)">
                        Air Freight (Urgent / Small Batch)
                      </option>
                      <option value="Sea Freight (Volume Container / LCL)">
                        Sea Freight (Volume Container / LCL)
                      </option>
                      <option value="FOB Kanpur / Delhi Port">FOB India / Discuss Incoterms</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-category"
                      className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                    >
                      Primary Product Category
                    </label>
                    <select
                      id="quote-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                      <option value="Multi-Category / Custom Collection">
                        Multi-Category / Custom Collection
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="quote-qty"
                      className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                    >
                      Estimated Order Quantity
                    </label>
                    <select
                      id="quote-qty"
                      value={estimatedQuantity}
                      onChange={(e) => setEstimatedQuantity(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value="Sample Order First">Sample Development First</option>
                      <option value="100–300 pcs">100–300 pcs (Initial MOQ)</option>
                      <option value="300–1,000 pcs">300–1,000 pcs</option>
                      <option value="1,000–5,000 pcs">1,000–5,000 pcs</option>
                      <option value="5,000+ pcs (Large Bulk Export Order)">
                        5,000+ pcs (Large Bulk Export Order)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-leather"
                    className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                  >
                    Preferred Leather Grade &amp; Finish
                  </label>
                  <select
                    id="quote-leather"
                    value={leatherPreference}
                    onChange={(e) => setLeatherPreference(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  >
                    <option value="Full-Grain Cowhide">Full-Grain Cowhide</option>
                    <option value="Top-Grain Cowhide">Top-Grain Cowhide</option>
                    <option value="Vegetable-Tanned Buffalo">Vegetable-Tanned Buffalo</option>
                    <option value="Aniline Sheep / Lambskin (Garments)">
                      Aniline Sheep / Lambskin (Garments)
                    </option>
                    <option value="Need Export Desk Recommendation">
                      Need Export Desk Recommendation
                    </option>
                  </select>
                </div>

                <div>
                  <span className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-2.5">
                    OEM &amp; Private-Label Requirements
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {OEM_CHECKBOXES.map((option) => {
                      const checked = oemRequirements.includes(option);
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 border rounded-sm font-body text-body-sm cursor-pointer transition-colors ${
                            checked
                              ? 'bg-light-surface-container border-light-primary text-light-on-surface'
                              : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleOemOption(option)}
                            className="accent-light-primary w-4 h-4"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block font-label text-label-md uppercase tracking-wider text-light-on-surface mb-1.5"
                  >
                    Custom Specifications, Target Price Point, or Tech Pack Notes
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share dimensions, colour codes (Pantone), lining preferences, or sample delivery address..."
                    className="w-full px-3.5 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4">
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Direct Kanpur factory quotation — no intermediary fees.
                  </p>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-7 py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    <span>Submit Quote Inquiry</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      send
                    </span>
                  </button>
                </div>
              </form>
            )}

            {/* Recent Submitted Inquiries History */}
            {submittedQuotes.length > 0 && (
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-6 space-y-4">
                <h3 className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                  Recent Inquiries Submitted From This Browser ({submittedQuotes.length})
                </h3>
                <div className="divide-y divide-light-outline-variant">
                  {submittedQuotes.map((q) => (
                    <div
                      key={q.referenceId}
                      className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2 text-body-sm"
                    >
                      <div>
                        <span className="font-mono text-light-primary mr-2">{q.referenceId}</span>
                        <span className="font-semibold text-light-on-surface">{q.companyName}</span>
                        <span className="text-light-on-surface-variant">
                          {' '}
                          · {q.category} ({q.estimatedQuantity})
                        </span>
                      </div>
                      <span className="font-mono text-xs text-light-secondary">{q.submittedAt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Export Desk Info & Terms */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-espresso text-on-espresso border border-dark-outline-variant rounded-sm p-6 lg:p-8 space-y-6">
              <div>
                <p className="font-label text-label-sm uppercase tracking-widest text-gold">
                  Direct Factory Contact
                </p>
                <h2 className="font-headline text-headline-md text-on-espresso mt-1">
                  Jajmau, Kanpur Export Desk
                </h2>
                <p className="font-body text-body-sm text-dark-on-surface-variant mt-2">
                  Communicate directly with our Kanpur production and export coordinators for fast
                  costing, sample development, and shipping quotes.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-dark-outline-variant">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-gold mt-0.5" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <div className="font-label text-label-sm uppercase tracking-wider text-gold">
                      Manufacturing Facility
                    </div>
                    <div className="font-body text-body-sm text-on-espresso mt-0.5">
                      {EXPORT_CONTACT.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-gold mt-0.5" aria-hidden="true">
                    mail
                  </span>
                  <div>
                    <div className="font-label text-label-sm uppercase tracking-wider text-gold">
                      Export Desk Email
                    </div>
                    <a
                      href={`mailto:${EXPORT_CONTACT.email}`}
                      className="font-body text-body-sm text-on-espresso hover:text-gold transition-colors mt-0.5 block"
                    >
                      {EXPORT_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-gold mt-0.5" aria-hidden="true">
                    chat
                  </span>
                  <div>
                    <div className="font-label text-label-sm uppercase tracking-wider text-gold">
                      WhatsApp Direct Line
                    </div>
                    <a
                      href={`https://wa.me/${EXPORT_CONTACT.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-body-sm text-on-espresso hover:text-gold transition-colors mt-0.5 block"
                    >
                      {EXPORT_CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${EXPORT_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-on-whatsapp px-5 py-3.5 rounded-sm font-label text-label-md uppercase tracking-wider transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Message on WhatsApp</span>
              </a>
            </div>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-6 space-y-4">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Commercial &amp; Export Terms
              </h3>
              <dl className="space-y-3 text-body-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-light-outline-variant pb-2">
                  <dt className="text-light-on-surface-variant">Production Capacity</dt>
                  <dd className="font-mono text-light-on-surface sm:text-right">
                    Flexible &amp; Scalable (As Per Buyer Demand)
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-light-outline-variant pb-2">
                  <dt className="text-light-on-surface-variant">Minimum Order</dt>
                  <dd className="font-mono text-light-on-surface sm:text-right tabular-nums">
                    MOQ: 100 PCS | Bulk Orders Accepted
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-light-outline-variant pb-2">
                  <dt className="text-light-on-surface-variant">Dispatch Timeframe</dt>
                  <dd className="font-mono text-light-on-surface tabular-nums">25–30 days</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 border-b border-light-outline-variant pb-2">
                  <dt className="text-light-on-surface-variant">Sampling</dt>
                  <dd className="text-light-on-surface sm:text-right">Available upon request</dd>
                </div>
                <div>
                  <dt className="text-light-on-surface-variant">Payment Methods</dt>
                  <dd className="text-light-on-surface mt-1">
                    Wire Transfer (T/T) or Letter of Credit (L/C), confirmed on formal Proforma
                    Invoice upon quotation.
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
