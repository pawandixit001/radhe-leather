import { useState } from 'react';
import {
  EXPORT_BENCHMARKS,
  EXPORT_CONTACT,
  EXPORT_STAGES,
  FAQ_ITEMS,
  KANPUR_HIGHLIGHTS,
  LOOKBOOK_ITEMS,
  MANUFACTURING_PILLARS,
  OEM_BENCHMARKS,
  OEM_STAGES,
  PARTNER_COMMITMENTS,
  PRODUCT_CATEGORIES,
  QUALITY_INSPECTION_STAGES,
  QUALITY_TOLERANCES,
  STITCH_IMAGES,
} from '../data/leatherCatalogue';
import { CategoryId, PageRoute } from '../types';
import { ResilientImage } from './ResilientImage';

export type StandardTab = 'oem' | 'quality' | 'export';

interface HomeViewProps {
  activeStandardTab: StandardTab;
  onStandardTabChange: (tab: StandardTab) => void;
  onNavigate: (route: PageRoute, options?: { sectionId?: string; category?: CategoryId }) => void;
  onOpenCataloguePdf: () => void;
  onOpenLightbox: (index: number) => void;
}

const STANDARD_TABS: {
  id: StandardTab;
  index: string;
  label: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  ledgerTitle: string;
  ledgerBadge: string;
  ctaLabel: string;
}[] = [
  {
    id: 'oem',
    index: '01',
    label: 'OEM & Private Label',
    kicker: 'Private-Label Manufacturing',
    title: 'Bespoke Branding, Hardware & Packaging Under Your Label',
    subtitle:
      'From custom heated brass debossing dies to Pantone-matched drum dyeing and rigid presentation boxes, we manufacture retail-ready lines starting at 100 pieces per style.',
    image: STITCH_IMAGES.oemPackaging,
    imageAlt: 'Hot-foil brass stamping machine embossing a gold logo onto a brown genuine leather wallet',
    ledgerTitle: 'OEM Production Benchmarks',
    ledgerBadge: 'Private Label',
    ctaLabel: 'Discuss OEM Specifications',
  },
  {
    id: 'quality',
    index: '02',
    label: 'Quality Assurance',
    kicker: 'Quality Assurance Protocol',
    title: 'Three-Stage Inspection Before Any Carton Is Sealed',
    subtitle:
      'Every export order in Jajmau is tracked through three documented checkpoints—from raw hide selection to hardware tension and final carton sealing.',
    image: STITCH_IMAGES.qaStitching,
    imageAlt: 'Inspector checking cognac brown leather hide with a dial thickness gauge beside brass buckles and zippers',
    ledgerTitle: 'Factory Inspection Benchmarks',
    ledgerBadge: 'Kanpur QC',
    ctaLabel: 'Request Sample & Swatches',
  },
  {
    id: 'export',
    index: '03',
    label: 'Export & Shipping',
    kicker: 'Global Logistics & Freight',
    title: 'Moisture-Protected Export Packing & Worldwide Freight',
    subtitle:
      'Whether shipping an urgent 100-piece boutique run by air cargo or multi-thousand-piece LCL/FCL container volume by sea, every carton is sealed for international transit.',
    image: STITCH_IMAGES.exportLogistics,
    imageAlt: 'Stacked MADE IN INDIA export cartons on pallets staged in an air and sea freight warehouse',
    ledgerTitle: 'Export Logistics Benchmarks',
    ledgerBadge: 'Air & Sea',
    ctaLabel: 'Request FOB / CIF Quote',
  },
];

export function HomeView({
  activeStandardTab,
  onStandardTabChange,
  onNavigate,
  onOpenCataloguePdf,
  onOpenLightbox,
}: HomeViewProps) {
  const [expandedFaqs, setExpandedFaqs] = useState<number[]>([0]);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  const handleSelectStandard = (tab: StandardTab, scrollToBench = false) => {
    onStandardTabChange(tab);
    setActiveStageIndex(0);
    if (scrollToBench) {
      const el = document.getElementById('standards-showcase');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const toggleFaq = (idx: number) => {
    setExpandedFaqs((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const allFaqsOpen = expandedFaqs.length === FAQ_ITEMS.length;

  const activeTabMeta =
    STANDARD_TABS.find((t) => t.id === activeStandardTab) || STANDARD_TABS[1];
  const activeStages =
    activeStandardTab === 'oem'
      ? OEM_STAGES
      : activeStandardTab === 'export'
      ? EXPORT_STAGES
      : QUALITY_INSPECTION_STAGES;
  const activeBenchmarks =
    activeStandardTab === 'oem'
      ? OEM_BENCHMARKS
      : activeStandardTab === 'export'
      ? EXPORT_BENCHMARKS
      : QUALITY_TOLERANCES;

  return (
    <>
      {/* 1. Montblanc-Inspired Full-Bleed Hero Section */}
      <section className="relative bg-espresso text-on-espresso overflow-hidden min-h-[520px] sm:min-h-[640px] flex items-center">
        <ResilientImage
          src={STITCH_IMAGES.heroAtelier}
          alt="Handcrafted saddle tan genuine leather handbag and weekender duffle bag by Radhe Leather Co."
          width={1408}
          height={792}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-14 sm:py-20 lg:py-28">
          <div className="max-w-2xl flex flex-col gap-5 sm:gap-6">
            <div className="w-12 h-px bg-gold" />
            <p className="font-label text-label-sm sm:text-label-md uppercase tracking-widest text-gold">
              International B2B Leather Manufacturer &amp; Exporter
            </p>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-espresso text-balance">
              Made in Kanpur, Shipped Worldwide.
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Radhe Leather Co. partners with international importers, fashion brands, and
              private-label buyers across the USA, UK, Europe, Dubai, and India—delivering genuine
              leather goods from Jajmau, Kanpur with flexible, scalable production capacity tailored
              to buyer demand.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 sm:px-6 py-3.5 rounded-sm font-label text-label-md sm:text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer sm:whitespace-nowrap text-center"
              >
                <span>Request B2B Quote</span>
              </button>
              <button
                type="button"
                onClick={onOpenCataloguePdf}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-gold text-on-espresso bg-espresso/60 px-5 sm:px-6 py-3.5 rounded-sm font-label text-label-md sm:text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-dark-surface-container-high cursor-pointer sm:whitespace-nowrap text-center"
              >
                <span className="material-symbols-outlined text-title-md text-gold shrink-0" aria-hidden="true">
                  download
                </span>
                <span>Download Product Catalogue PDF</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-dark-outline-variant">
              <a
                href={`https://wa.me/${EXPORT_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-body-sm text-gold hover:text-on-espresso transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp Direct Inquiry</span>
              </a>
              <a
                href={`mailto:${EXPORT_CONTACT.email}`}
                className="inline-flex items-center gap-2 font-body text-body-sm text-dark-on-surface-variant hover:text-on-espresso transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
                <span>Email Export Desk</span>
              </a>
              <span className="font-body text-body-sm text-dark-outline ml-auto hidden sm:inline">
                Illustrative product showcase
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & Key Export Metrics Strip */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-light-outline-variant">
          <div className="flex flex-col gap-1 lg:pr-8">
            <span className="font-mono text-mono-md text-light-secondary uppercase">
              Capacity: As Per Buyer Demand
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              Flexible Capacity
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Scalable As Per Demand
            </span>
          </div>
          <div className="flex flex-col gap-1 lg:px-8">
            <span className="font-mono text-mono-md text-light-secondary uppercase tabular-nums">
              MOQ: 100 PCS | Bulk Orders Accepted
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              Capacity: Flexible &amp; Scalable
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Trial runs to large export volumes
            </span>
          </div>
          <div className="flex flex-col gap-1 lg:px-8">
            <span className="font-mono text-mono-md text-light-secondary uppercase tabular-nums">
              25–30 DAYS
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              Estimated Delivery
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Air &amp; sea freight options
            </span>
          </div>
          <div className="flex flex-col gap-1 lg:pl-8">
            <span className="font-mono text-mono-md text-light-secondary uppercase">
              USA · UK · EU · DUBAI
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              Global Export Focus
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Plus Indian bulk buyers
            </span>
          </div>
        </div>
      </section>

      {/* 3. Company Introduction & Kanpur Heritage */}
      <section
        id="about-kanpur"
        className="scroll-mt-24 py-14 sm:py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="w-12 h-px bg-gold" />
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Kanpur — The Leather City of India
            </p>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Built on Craftsmanship, Structured for Global B2B Supply
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Based in Jajmau, Kanpur, Radhe Leather Co. brings together skilled leather artisans and
              disciplined export operations. As we begin our international export journey, our focus
              is straightforward: genuine leather products, transparent MOQs, consistent quality
              checking, and responsive direct communication.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Whether you are sourcing for a retail chain in London, a fashion label in New York, a
              distributor in Dubai, or a boutique in India, every order is managed from hide
              selection to export-safe carton packing.
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-light-outline-variant">
              {KANPUR_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <dt className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                    {item.label}
                  </dt>
                  <dd className="font-title text-body-md font-semibold text-light-on-surface mt-0.5">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-1 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('products', { category: 'all' })}
                className="inline-flex items-center gap-2 font-label text-label-lg uppercase tracking-wider text-light-primary hover:text-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span>Explore All 6 Categories</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectStandard('quality', true)}
                className="inline-flex items-center gap-2 font-label text-label-md uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change cursor-pointer"
              >
                <span>Inspect Our QC Protocol</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container">
              <ResilientImage
                src={STITCH_IMAGES.kanpurFactory}
                alt="Indian leather craftsperson stitching a tan leather panel on a flatbed machine in our Kanpur workshop"
                width={960}
                height={720}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2 font-body text-body-sm text-light-on-surface-variant">
              Kanpur workshop craftsmanship · Dedicated line supervision from raw hide grading to export packing.
            </p>
          </div>
        </div>
      </section>

      {/* 3b. Atelier Editorial Lookbook Gallery */}
      <section className="pb-14 sm:pb-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="w-12 h-px bg-gold" />
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Atelier Lookbook · Illustrative Showcase
            </p>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Craft, Hardware &amp; Presentation
            </h2>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Select any photograph to inspect full-resolution detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LOOKBOOK_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className={`${item.spanFull ? 'md:col-span-3' : ''} flex flex-col gap-2`}
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className={`group relative ${item.aspect} w-full overflow-hidden rounded-sm border border-light-outline-variant ${
                  item.spanFull ? 'bg-espresso' : 'bg-light-surface-container'
                } cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-light-primary`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  width={item.spanFull ? 1408 : 960}
                  height={item.spanFull ? 792 : 720}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 right-3 bg-espresso/85 border border-dark-outline-variant text-on-espresso px-3 py-1.5 rounded-sm font-label text-label-sm uppercase tracking-wider opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-state-change">
                  Plate 0{idx + 1} · Inspect
                </span>
              </button>
              <figcaption className="font-body text-body-sm text-light-on-surface-variant">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 4. Featured Product Categories (6 Categories) */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-14 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="w-12 h-px bg-gold" />
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Export Catalogue
              </p>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                Six Genuine Leather Collections
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Manufactured to specification with customisable leather grades, colours, hardware,
                and private-label branding. Initial MOQ: 100 pieces per style.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products', { category: 'all' })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-light-outline text-light-on-surface bg-transparent px-6 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:bg-light-surface-container-high shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>View Full Catalogue</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onNavigate('products', { category: category.id })}
                className="group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden transition-colors duration-state-change hover:border-light-primary h-full cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container-high">
                  <ResilientImage
                    src={category.image}
                    alt={category.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1 justify-between w-full">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {category.name}
                      </h3>
                      <span
                        className="material-symbols-outlined text-light-primary transition-transform duration-state-change group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </div>
                    <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                      {category.description}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-light-outline-variant font-mono text-mono-md text-light-secondary tabular-nums">
                    {category.moqLabel}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Manufacturing, OEM & Export Pillars */}
      <section
        id="manufacturing"
        className="scroll-mt-24 py-14 sm:py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="w-12 h-px bg-gold" />
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Jajmau Production Capabilities · Capacity: Flexible &amp; Scalable
            </p>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              End-to-End OEM, Quality &amp; Export Operations
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We scale production as per buyer demand - from 100 PCS trial order to large bulk
              export orders. Our Jajmau, Kanpur unit can expand workforce and shifts to meet urgent
              delivery timelines.
            </p>
          </div>
          <div className="flex flex-col gap-1 lg:text-right shrink-0">
            <span className="font-mono text-mono-md text-light-secondary uppercase">
              Capacity: As Per Buyer Demand
            </span>
            <span className="font-mono text-body-sm text-light-on-surface-variant">
              MOQ: 100 PCS | Bulk Orders Accepted
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {MANUFACTURING_PILLARS.map((pillar) => {
            const targetTab: StandardTab =
              pillar.id === 'oem-private-label'
                ? 'oem'
                : pillar.id === 'export-shipping'
                ? 'export'
                : 'quality';
            const isSelected = activeStandardTab === targetTab;
            return (
              <button
                key={pillar.id}
                id={pillar.id}
                type="button"
                onClick={() => handleSelectStandard(targetTab, true)}
                className={`group text-left bg-light-surface-container-low border rounded-sm overflow-hidden flex flex-col h-full transition-colors duration-state-change cursor-pointer ${
                  isSelected
                    ? 'border-light-primary'
                    : 'border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container-high">
                  <ResilientImage
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1 justify-between w-full">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-label text-label-md uppercase tracking-wider text-light-secondary">
                        {pillar.kicker}
                      </p>
                      <span className="font-mono text-mono-md text-light-outline tabular-nums">
                        {pillar.index}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm uppercase tracking-wider text-light-primary">
                    <span>Inspect Specifications</span>
                    <span
                      className="material-symbols-outlined text-title-md transition-transform duration-state-change group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      arrow_downward
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5b. Dedicated Standards & Capabilities Workbench (OEM / Quality / Export) */}
      <section
        id="standards-showcase"
        className="scroll-mt-24 bg-light-surface-container-low border-t border-light-outline-variant py-14 sm:py-16 lg:py-24"
      >
        {/* Anchor markers for direct scroll & accessibility */}
        <span id="quality-assurance" className="scroll-mt-24 block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Segmented Editorial Tab Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10">
            {STANDARD_TABS.map((tab) => {
              const active = activeStandardTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectStandard(tab.id, false)}
                  className={`px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-sm font-label text-xs sm:text-label-md uppercase tracking-wider border transition-colors duration-state-change cursor-pointer whitespace-nowrap flex items-center gap-2 sm:gap-2.5 ${
                    active
                      ? 'bg-espresso text-on-espresso border-espresso'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface'
                  }`}
                >
                  <span
                    className={`font-mono text-label-sm tabular-nums ${
                      active ? 'text-gold' : 'text-light-outline'
                    }`}
                  >
                    {tab.index}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-light-outline-variant">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="w-12 h-px bg-gold" />
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                {activeTabMeta.kicker}
              </p>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                {activeTabMeta.title}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
              {activeTabMeta.subtitle}
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Macro Craft Photography + Espresso Technical Ledger */}
            <div className="lg:col-span-5 flex flex-col border border-light-outline-variant rounded-sm overflow-hidden bg-espresso text-on-espresso">
              <div className="aspect-[4/3] lg:flex-1 overflow-hidden bg-dark-surface-container">
                <ResilientImage
                  src={activeTabMeta.image}
                  alt={activeTabMeta.imageAlt}
                  width={960}
                  height={720}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 lg:p-7 border-t border-dark-outline-variant space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm uppercase tracking-widest text-gold">
                    {activeTabMeta.ledgerTitle}
                  </span>
                  <span className="font-mono text-label-sm text-dark-outline uppercase">
                    {activeTabMeta.ledgerBadge}
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-2 border-t border-dark-outline-variant">
                  {activeBenchmarks.map((tol) => (
                    <div key={tol.label}>
                      <dt className="font-body text-body-sm text-dark-on-surface-variant">
                        {tol.label}
                      </dt>
                      <dd className="font-mono text-mono-md text-on-espresso mt-0.5 tabular-nums">
                        {tol.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Column: Interactive Three-Stage Protocol */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="border-t border-light-outline-variant">
                {activeStages.map((stage, idx) => {
                  const isActive = activeStageIndex === idx;
                  return (
                    <div
                      key={`${activeStandardTab}-${stage.step}`}
                      className={`border-b border-light-outline-variant transition-colors duration-state-change ${
                        isActive ? 'bg-light-surface-container-lowest' : 'bg-transparent'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isActive}
                        onClick={() => setActiveStageIndex(idx)}
                        className="w-full px-5 py-6 flex items-start justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="flex items-baseline gap-5">
                          <span
                            className={`font-mono text-title-md tabular-nums transition-colors ${
                              isActive ? 'text-light-primary' : 'text-light-outline'
                            }`}
                          >
                            {stage.step}
                          </span>
                          <div>
                            <p className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
                              {stage.phase}
                            </p>
                            <h3 className="font-headline text-headline-md text-light-on-surface mt-0.5 group-hover:text-light-primary transition-colors">
                              {stage.title}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 shrink-0 pt-1">
                          <span className="hidden sm:inline font-mono text-body-sm text-light-secondary tabular-nums">
                            {stage.metricValue}
                          </span>
                          <span
                            className={`material-symbols-outlined text-light-on-surface-variant transition-transform duration-state-change ${
                              isActive ? 'rotate-180 text-light-primary' : ''
                            }`}
                            aria-hidden="true"
                          >
                            expand_more
                          </span>
                        </div>
                      </button>

                      {isActive && (
                        <div className="px-4 sm:px-5 pb-6 pl-4 sm:pl-16 space-y-4">
                          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                            {stage.summary}
                          </p>
                          <ul className="space-y-2 pt-2 border-t border-light-outline-variant">
                            {stage.checkpoints.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 font-body text-body-sm text-light-on-surface"
                              >
                                <span
                                  className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5"
                                  aria-hidden="true"
                                >
                                  check
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="pt-1 flex items-center justify-between gap-2 text-body-sm">
                            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                              {stage.metricLabel}
                            </span>
                            <span className="font-mono text-light-primary tabular-nums text-right">
                              {stage.metricValue}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-title text-title-md text-light-on-surface">
                    Evaluate Our Leather &amp; Craft Firsthand
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Request a pre-production sample, swatch pack, or freight quotation prior to bulk
                    MOQ.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-light-primary text-light-primary px-5 py-2.5 rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-light-primary hover:text-light-on-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{activeTabMeta.ctaLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What Our Future Partners Can Expect */}
      <section className="bg-espresso text-on-espresso py-14 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl flex flex-col gap-3">
              <div className="w-12 h-px bg-gold mb-1" />
              <p className="font-label text-label-md uppercase tracking-widest text-gold">
                Our Commitment to B2B Buyers
              </p>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-espresso text-balance">
                What Our Future Partners Can Expect
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                As a new international exporter built on Kanpur&apos;s leather heritage, we earn
                trust through clarity, realistic commitments, and direct accountability.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-gold text-gold px-5 py-3 rounded-sm font-label text-label-md uppercase tracking-wider hover:bg-gold hover:text-espresso transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Start Partnership Inquiry</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNER_COMMITMENTS.map((item) => (
              <div
                key={item.title}
                className="border border-dark-outline-variant bg-dark-surface-container-low p-6 rounded-sm flex flex-col gap-2"
              >
                <span
                  className="material-symbols-outlined text-gold text-headline-md"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <h3 className="font-title text-title-lg text-on-espresso">{item.title}</h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-14 sm:py-16 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-3">
            <div className="w-12 h-px bg-gold" />
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Buyer Information
            </p>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface">
              Frequently Asked Questions
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              setExpandedFaqs(allFaqsOpen ? [] : FAQ_ITEMS.map((_, idx) => idx))
            }
            className="font-label text-label-md uppercase tracking-wider text-light-primary hover:text-light-primary-container transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            {allFaqsOpen ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div className="border-t border-light-outline-variant">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = expandedFaqs.includes(idx);
            return (
              <div key={faq.question} className="border-b border-light-outline-variant py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between gap-4 text-left font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span
                    className={`material-symbols-outlined text-light-on-surface-variant transition-transform duration-state-change shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-3 pr-2 sm:pr-8">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Need specific testing certificates, custom leather thickness, or freight terms?
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase tracking-wider text-light-primary hover:text-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Ask Our Kanpur Export Desk</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </section>

      {/* 8. Final B2B Conversion Banner */}
      <section className="bg-light-surface-container border-t border-light-outline-variant py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-6">
          <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
            Start Your Sourcing Inquiry
          </p>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Ready to Discuss Your Next Leather Collection?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Share your target product category, quantity, and customisation requirements. Our
            Kanpur export desk responds promptly with specifications and pricing.
          </p>
          <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer whitespace-nowrap"
            >
              <span>Open Get Quote Form</span>
            </button>
            <a
              href={`https://wa.me/${EXPORT_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-espresso text-on-espresso px-6 py-3.5 rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-light-inverse-surface transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md text-gold" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
