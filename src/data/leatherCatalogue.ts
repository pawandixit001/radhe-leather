import { ProductCategory, ProductItem } from '../types';

export const EXPORT_CONTACT = {
  company: 'Radhe Leather Co.',
  location: 'Jajmau, Kanpur, Uttar Pradesh, India',
  shortLocation: 'JAJMAU, KANPUR, INDIA',
  email: 'yours.pawan.dixit@gmail.com',
  whatsappDisplay: '+919569862667',
  whatsappNumber: '919569862667',
  capacity: 'As Per Buyer Demand',
  capacityLabel: 'Flexible & Scalable',
  moq: '100 PCS | Bulk Orders Accepted',
  delivery: '25–30 DAYS',
  markets: 'USA · UK · EU · DUBAI',
};

export const STITCH_IMAGES = {
  heroAtelier: '/images/hero-atelier.jpg',
  kanpurFactory: '/images/kanpur-workshop.jpg',
  craftWorkshop: '/images/craft-workshop.jpg',
  handbagBrown: '/images/handbags.jpg',
  womensToteTanBlack: '/images/womens-tote.jpg',
  jacketBlackBiker: '/images/jackets.jpg',
  beltBrownGold: '/images/belt-gold-buckle.jpg',
  walletBlackBifold: '/images/wallet-black-bifold.jpg',
  shoesLoafers: '/images/shoes-loafers.jpg',
  duffleTanTravel: '/images/duffle-tan-travel.jpg',
  leatherTexture: '/images/leather-texture.jpg',
  oemPackaging: '/images/oem-embossing.jpg',
  qaStitching: '/images/qc-hides-hardware.jpg',
  exportLogistics: '/images/export-warehouse.jpg',
  watchRollStudio: '/images/watch-roll-studio.jpg',
  passportHolderStudio: '/images/passport-holder-studio.jpg',
  cardholderStudio: '/images/cardholder-studio.jpg',
  doppKitStudio: '/images/dopp-kit-studio.jpg',
  briefcaseStudio: '/images/briefcase-studio.jpg',
  oxfordShoeStudio: '/images/oxford-shoe-studio.jpg',
  bucketBagStudio: '/images/bucket-bag-studio.jpg',
  bomberJacketStudio: '/images/bomber-jacket-studio.jpg',
  leatherBlazerStudio: '/images/leather-blazer-studio.jpg',
  chelseaBootStudio: '/images/chelsea-boot-studio.jpg',
  messengerBagStudio: '/images/messenger-bag-studio.jpg',
  valetDeskStudio: '/images/valet-desk-studio.jpg',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'handbags',
    name: 'Leather Handbags',
    shortName: 'Handbags',
    description:
      'Structured totes, satchels, and crossbody bags in full-grain and top-grain cowhide.',
    moqLabel: 'MOQ: 100 PCS',
    image: STITCH_IMAGES.womensToteTanBlack,
    imageAlt: 'Two-tone tan and black womens structured genuine leather tote handbag',
  },
  {
    id: 'jackets',
    name: 'Leather Jackets',
    shortName: 'Jackets',
    description:
      'Moto, bomber, and tailored blazers crafted in supple sheep and lambskin leather.',
    moqLabel: 'MOQ: 100 PCS',
    image: STITCH_IMAGES.jacketBlackBiker,
    imageAlt: 'Black mens genuine leather biker jacket on wooden hanger',
  },
  {
    id: 'wallets-belts',
    name: 'Wallets & Belts',
    shortName: 'Wallets & Belts',
    description:
      'Bifold wallets, slim cardholders, and full-grain formal & casual belts with custom buckles.',
    moqLabel: 'MOQ: 100 PCS',
    image: STITCH_IMAGES.beltBrownGold,
    imageAlt: 'Brown full-grain leather belt with solid gold brass buckle flat lay',
  },
  {
    id: 'shoes-loafers',
    name: 'Leather Shoes & Loafers',
    shortName: 'Shoes & Loafers',
    description:
      'Penny loafers, derbies, and dress oxfords with hand-finished leather uppers and linings.',
    moqLabel: 'MOQ: 100 PAIRS',
    image: STITCH_IMAGES.shoesLoafers,
    imageAlt: 'Hand-burnished tan genuine leather penny loafers',
  },
  {
    id: 'laptop-duffle',
    name: 'Laptop & Duffle Bags',
    shortName: 'Laptop & Duffle',
    description:
      'Executive laptop briefcases, messenger bags, and cabin-sized leather weekender duffles.',
    moqLabel: 'MOQ: 100 PCS',
    image: STITCH_IMAGES.duffleTanTravel,
    imageAlt: 'Cognac tan genuine leather weekender travel duffle bag',
  },
  {
    id: 'accessories',
    name: 'Leather Accessories',
    shortName: 'Accessories',
    description:
      'Passport sleeves, watch rolls, desk mats, and corporate gifting leather sets.',
    moqLabel: 'MOQ: 100 PCS',
    image: STITCH_IMAGES.watchRollStudio,
    imageAlt: 'Three-slot dark brown pebbled leather travel watch roll with suede cushions',
  },
];

export const PRODUCT_CATALOGUE: ProductItem[] = [
  // Handbags
  {
    id: 'hb-structured-tote',
    sku: 'RLC-HB-101',
    categoryId: 'handbags',
    categoryLabel: 'Leather Handbags',
    name: 'Kanpur Structured Executive Tote',
    leatherGrade: 'Full-Grain Cowhide',
    summary:
      'Architectural day tote with reinforced rolled handles, interior zip compartment, and brass base studs.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '38 × 29 × 14 cm',
    thickness: '1.4–1.6 mm drum-dyed cowhide',
    hardware: 'Brushed brass / Gunmetal / Light gold',
    lining: 'Heavyweight 100% cotton twill (customisable)',
    colors: ['Saddle Tan', 'Espresso', 'Obsidian Black', 'Cognac'],
    oemOptions: ['Blind Debossing', 'Gold Foil Stamp', 'Custom Woven Label', 'Branded Dust Bag'],
    packingSpec: 'Individual non-woven dust bag + silica gel + 5-ply moisture-sealed master carton',
    image: STITCH_IMAGES.handbagBrown,
    imageAlt: 'Brown premium genuine leather structured handbag on warm tan background',
  },
  {
    id: 'hb-saddle-crossbody',
    sku: 'RLC-HB-104',
    categoryId: 'handbags',
    categoryLabel: 'Leather Handbags',
    name: 'Two-Tone Women\'s Structured Leather Tote',
    leatherGrade: 'Top-Grain Leather',
    summary:
      'Architectural tan and obsidian black women\'s leather tote with buckled straps, brass base studs, and gusseted interior.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '35 × 28 × 13 cm',
    thickness: '1.4–1.5 mm two-tone pebbled & smooth cowhide',
    hardware: 'Brushed gold buckles & smooth-glide YKK zip',
    lining: 'Microsuede or organic cotton drill',
    colors: ['Tan & Black', 'Cognac', 'Oxblood', 'Obsidian Black'],
    oemOptions: ['Custom Buckle Engraving', 'Blind Debossing', 'Rigid Gift Box'],
    packingSpec: 'Stuffed with acid-free tissue + dust bag + export poly-lined carton',
    image: STITCH_IMAGES.womensToteTanBlack,
    imageAlt: 'Two-tone tan and black womens leather tote bag on travertine plinth',
  },
  {
    id: 'hb-atelier-bucket',
    sku: 'RLC-HB-108',
    categoryId: 'handbags',
    categoryLabel: 'Leather Handbags',
    name: 'Drawstring Atelier Bucket Bag',
    leatherGrade: 'Full-Grain Cowhide',
    summary:
      'Supple drum-milled cowhide bucket silhouette with removable internal pouch and solid brass eyelets.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '28 × 31 × 15 cm',
    thickness: '1.4 mm milled full-grain hide',
    hardware: 'Solid brass grommets & swivel clasps',
    lining: 'Unlined suede interior or cotton canvas',
    colors: ['Chestnut', 'Warm Taupe', 'Espresso', 'Black'],
    oemOptions: ['Foil Logo Stamp', 'Custom Hangtags', 'Cotton Dust Bag'],
    packingSpec: 'Individual dust cover + corrugated export carton (12 pcs/carton)',
    image: STITCH_IMAGES.bucketBagStudio,
    imageAlt: 'Chestnut brown drum-milled cowhide drawstring leather bucket bag with brass eyelets',
  },

  // Jackets
  {
    id: 'jk-moto-rider',
    sku: 'RLC-JK-201',
    categoryId: 'jackets',
    categoryLabel: 'Leather Jackets',
    name: 'Classic Moto Biker Jacket',
    leatherGrade: 'Supple Lambskin',
    summary:
      'Tailored asymmetrical moto silhouette featuring YKK metal #8 zippers, quilted shoulder panels, and satin lining.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: 'EU/US Sizes XS–3XL (Custom grading)',
    thickness: '0.8–1.0 mm aniline lambskin',
    hardware: 'YKK Antique Silver / Gunmetal #8 zippers',
    lining: '100% Viscose twill or quilted poly-satin',
    colors: ['Jet Black', 'Dark Espresso', 'Cognac', 'Oxblood'],
    oemOptions: ['Custom Zipper Pulls', 'Woven Neck Label', 'Leather Size Tab', 'Garment Bag'],
    packingSpec: 'Flat-packed on padded hanger or folded in breathable garment bag',
    image: STITCH_IMAGES.jacketBlackBiker,
    imageAlt: 'Black mens genuine leather biker jacket on wooden hanger',
  },
  {
    id: 'jk-flight-bomber',
    sku: 'RLC-JK-205',
    categoryId: 'jackets',
    categoryLabel: 'Leather Jackets',
    name: 'Heritage Flight Bomber Jacket',
    leatherGrade: 'Top-Grain Leather',
    summary:
      'Structured shearling-ready or clean-collar bomber crafted in drum-dyed sheep leather with ribbed cuffs.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: 'EU/US Sizes S–3XL (Custom fit chart)',
    thickness: '0.9–1.1 mm waxed sheep nappa',
    hardware: 'Heavy-duty antique brass two-way front zipper',
    lining: 'Brushed cotton check or quilted twill',
    colors: ['Chestnut Brown', 'Espresso', 'Midnight Black'],
    oemOptions: ['Embossed Leather Patch', 'Custom Lining Print', 'Private Label Hangtag'],
    packingSpec: 'Individual poly-sleeve + desiccant + waterproofed export carton',
    image: STITCH_IMAGES.bomberJacketStudio,
    imageAlt: 'Chestnut brown waxed sheep leather flight bomber jacket with ribbed cuffs and brass zip',
  },
  {
    id: 'jk-tailored-blazer',
    sku: 'RLC-JK-209',
    categoryId: 'jackets',
    categoryLabel: 'Leather Jackets',
    name: 'Two-Button Tailored Leather Blazer',
    leatherGrade: 'Supple Lambskin',
    summary:
      'Smart-casual menswear and womenswear blazer with notch lapels, horn-style buttons, and pick-stitched seams.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: 'US/UK 36–46 or Women 4–16',
    thickness: '0.75–0.9 mm soft milled lambskin',
    hardware: 'Natural horn / Matte corozo buttons',
    lining: 'Breathable Bemberg cupro or viscose',
    colors: ['Dark Espresso', 'Black', 'Saddle Cognac'],
    oemOptions: ['Custom Inner Pocket Label', 'Branded Garment Cover', 'Bespoke Sizing'],
    packingSpec: 'Garment bag on wide-shoulder hanger in reinforced export box',
    image: STITCH_IMAGES.leatherBlazerStudio,
    imageAlt: 'Dark espresso two-button tailored genuine lambskin leather blazer on wooden hanger',
  },

  // Wallets & Belts
  {
    id: 'wb-rfid-bifold',
    sku: 'RLC-WB-301',
    categoryId: 'wallets-belts',
    categoryLabel: 'Wallets & Belts',
    name: 'RFID-Shielded Bifold Heritage Wallet',
    leatherGrade: 'Vegetable-Tanned Buffalo',
    summary:
      'Six-slot bifold wallet with dual currency dividers, turned-edge finishing, and optional RFID lining.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '11.2 × 9.0 × 1.5 cm',
    thickness: '1.1–1.2 mm skived vegetable-tanned leather',
    hardware: 'Optional RFID blocking copper-nickel mesh',
    lining: 'Moire taffeta & cotton drill',
    colors: ['Saddle Tan', 'Chestnut', 'Espresso', 'Black'],
    oemOptions: ['Blind Interior Debossing', 'Gold/Silver Foil Logo', 'Two-Piece Rigid Gift Box'],
    packingSpec: 'Tissue-wrapped in rigid private-label box, 100 pcs/master export carton',
    image: STITCH_IMAGES.walletBlackBifold,
    imageAlt: 'Black genuine bifold leather wallet with fine stitching detail',
  },
  {
    id: 'wb-dress-belt',
    sku: 'RLC-WB-304',
    categoryId: 'wallets-belts',
    categoryLabel: 'Wallets & Belts',
    name: 'Full-Grain Stitched Dress & Casual Belt',
    leatherGrade: 'Full-Grain Cowhide',
    summary:
      'Single-piece 35mm strap with bevelled burnished edges, waxed thread perimeter stitch, and solid brass buckle.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: 'Width 32mm / 35mm / 38mm · Lengths 85–125 cm',
    thickness: '3.6–4.0 mm single-layer full-grain strap',
    hardware: 'Solid brass / Zinc alloy nickel-free buckle',
    lining: 'Single-piece full grain or nubuck-backed',
    colors: ['Saddle Brown', 'Black', 'Dark Havana', 'Cognac'],
    oemOptions: ['Laser-Engraved Buckle', 'Tip Logo Debossing', 'Custom Belt Sleeve'],
    packingSpec: 'Coiled in cotton pouch or flat-packed in custom display boxes',
    image: STITCH_IMAGES.beltBrownGold,
    imageAlt: 'Brown full-grain leather belt with solid gold brass buckle flat lay',
  },
  {
    id: 'wb-slim-cardholder',
    sku: 'RLC-WB-307',
    categoryId: 'wallets-belts',
    categoryLabel: 'Wallets & Belts',
    name: 'Minimalist Six-Card Slim Sleeve',
    leatherGrade: 'Full-Grain Cowhide',
    summary:
      'Ultra-thin everyday pocket cardholder with centre thumb-slide pocket and hand-waxed burnished edges.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '10.2 × 7.5 × 0.6 cm',
    thickness: '1.0–1.2 mm full-grain calf/cowhide',
    hardware: 'None (pure leather construction)',
    lining: 'RFID-shielded cotton lining',
    colors: ['Obsidian', 'Saddle Tan', 'Deep Forest', 'Oxblood'],
    oemOptions: ['Foil Monogramming', 'Blind Deboss', 'Presentation Box'],
    packingSpec: 'Individual cotton sleeve + rigid gift box + export carton',
    image: STITCH_IMAGES.cardholderStudio,
    imageAlt: 'Dark brown full-grain genuine leather six-card slim sleeve with stitched edges',
  },

  // Shoes & Loafers
  {
    id: 'sl-penny-loafer',
    sku: 'RLC-SL-401',
    categoryId: 'shoes-loafers',
    categoryLabel: 'Leather Shoes & Loafers',
    name: 'Hand-Burnished Kanpur Penny Loafer',
    leatherGrade: 'Full-Grain Cowhide',
    summary:
      'Classic apron-toe penny loafer crafted on an anatomical last with full calfskin lining and stacked heel.',
    moq: 'MOQ: 100 PAIRS',
    moqQty: 100,
    unitLabel: 'PAIRS',
    leadTime: '25–30 Days',
    dimensions: 'EU 39–46 / UK 6–12 / US 7–13',
    thickness: '1.4–1.6 mm crust-dyed burnishable cowhide',
    hardware: 'Blake-stitched leather or TPU anti-slip outsole',
    lining: 'Breathable vegetable-tanned goat/calf lining',
    colors: ['Burnished Tan', 'Espresso', 'Oxblood', 'Black'],
    oemOptions: ['Insole Gold Foil Crest', 'Outsole Embossing', 'Custom Shoe Box & Bags'],
    packingSpec: 'Individual shoe bags + shoe trees (optional) + branded rigid shoe box',
    image: STITCH_IMAGES.shoesLoafers,
    imageAlt: 'Hand-burnished tan genuine leather penny loafers',
  },
  {
    id: 'sl-captoe-oxford',
    sku: 'RLC-SL-404',
    categoryId: 'shoes-loafers',
    categoryLabel: 'Leather Shoes & Loafers',
    name: 'Executive Cap-Toe Dress Oxford',
    leatherGrade: 'Full-Grain Cowhide',
    summary:
      'Formal closed-lacing Oxford built for UK, EU, and Middle East dress footwear buyers with cushioned footbed.',
    moq: 'MOQ: 100 PAIRS',
    moqQty: 100,
    unitLabel: 'PAIRS',
    leadTime: '25–30 Days',
    dimensions: 'EU 39–46 / UK 6–12',
    thickness: '1.5 mm box-calf finish cowhide',
    hardware: 'Waxed cotton dress laces · Stacked leather heel',
    lining: 'Full leather sock & quarter lining',
    colors: ['Jet Black', 'Dark Espresso', 'Antique Cognac'],
    oemOptions: ['Bespoke Last Adjustments', 'Private Label Sock Stamp', 'Custom Box'],
    packingSpec: 'Tissue-wrapped pair in cotton dust bags + 10 pairs/master carton',
    image: STITCH_IMAGES.oxfordShoeStudio,
    imageAlt: 'Dark espresso full-grain leather cap-toe dress oxford shoes',
  },
  {
    id: 'sl-chelsea-boot',
    sku: 'RLC-SL-408',
    categoryId: 'shoes-loafers',
    categoryLabel: 'Leather Shoes & Loafers',
    name: 'Pull-On Suede & Grain Chelsea Boot',
    leatherGrade: 'Top-Grain Leather',
    summary:
      'Versatile ankle boot with heavy-elasticated side gussets, woven pull-tabs, and storm-welted sole profile.',
    moq: 'MOQ: 100 PAIRS',
    moqQty: 100,
    unitLabel: 'PAIRS',
    leadTime: '25–30 Days',
    dimensions: 'EU 39–46 / US 7–13',
    thickness: '1.6 mm oiled pull-up leather or water-repellent suede',
    hardware: 'High-recovery elasticated gore + storm welt',
    lining: 'Full leather lining with memory-foam heel pad',
    colors: ['Snuff Suede', 'Espresso Pull-Up', 'Black'],
    oemOptions: ['Custom Pull-Tab Jacquard', 'Private Label Insole', 'Branded Carton'],
    packingSpec: 'Pair packed with collar shapers + dust bags + export box',
    image: STITCH_IMAGES.chelseaBootStudio,
    imageAlt: 'Snuff suede and espresso full-grain leather ankle Chelsea boots with stacked heel',
  },

  // Laptop & Duffle Bags
  {
    id: 'ld-weekender-duffle',
    sku: 'RLC-LD-501',
    categoryId: 'laptop-duffle',
    categoryLabel: 'Laptop & Duffle Bags',
    name: 'Cabin Weekender Leather Duffle',
    leatherGrade: 'Full-Grain Cowhide',
    summary:
      'Airline-cabin compliant travel duffle with full-length brass zipper, detachable padded strap, and protective studs.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '52 × 28 × 25 cm (Cabin Compliant)',
    thickness: '1.6–1.8 mm full-grain pull-up cowhide',
    hardware: 'Solid cast brass D-rings & YKK #10 metal zipper',
    lining: 'Water-resistant 16oz dyed canvas',
    colors: ['Cognac', 'Chestnut', 'Dark Espresso', 'Black'],
    oemOptions: ['Debossed Luggage Tag', 'Custom Strap Pad Logo', 'Branded Cotton Dust Bag'],
    packingSpec: 'Folded flat or air-pillowed in heavy cotton dust bag + 5-ply master carton',
    image: STITCH_IMAGES.duffleTanTravel,
    imageAlt: 'Full-grain tan genuine leather weekender travel duffle bag',
  },
  {
    id: 'ld-executive-briefcase',
    sku: 'RLC-LD-504',
    categoryId: 'laptop-duffle',
    categoryLabel: 'Laptop & Duffle Bags',
    name: '16-Inch Executive Laptop Briefcase',
    leatherGrade: 'Vegetable-Tanned Buffalo',
    summary:
      'Padded 16" laptop sleeve, trolley pass-through strap, organizer pockets, and solid brass lockable hardware.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '41 × 30 × 10 cm (Fits 16" Laptop)',
    thickness: '1.6 mm vegetable-tanned buffalo hide',
    hardware: 'Brushed antique brass buckles & trolley sleeve',
    lining: 'High-density quilted laptop foam + twill lining',
    colors: ['Chestnut', 'Espresso', 'Saddle Tan', 'Black'],
    oemOptions: ['Front Flap Debossing', 'Metal Nameplate', 'Custom Gift Packaging'],
    packingSpec: 'Protective foam corners + dust bag + moisture-barrier export carton',
    image: STITCH_IMAGES.briefcaseStudio,
    imageAlt: 'Chestnut brown full-grain 16-inch executive leather laptop briefcase with brass clasp',
  },
  {
    id: 'ld-messenger-satchel',
    sku: 'RLC-LD-509',
    categoryId: 'laptop-duffle',
    categoryLabel: 'Laptop & Duffle Bags',
    name: 'Heritage Saddle Messenger Bag',
    leatherGrade: 'Vegetable-Tanned Buffalo',
    summary:
      'Crossbody commuter messenger featuring quick-release concealed tuck locks under classic brass roller buckles.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '38 × 28 × 11 cm (Fits 15" Laptop)',
    thickness: '1.7 mm oil-tanned buffalo leather',
    hardware: 'Antique brass roller buckles with magnetic snap',
    lining: 'Heavy olive or khaki cotton canvas',
    colors: ['Distressed Tan', 'Dark Brown', 'Black'],
    oemOptions: ['Blind Logo Stamp', 'Custom Woven Care Card', 'Dust Bag'],
    packingSpec: 'Individual dust cover + silica desiccant + 6 pcs/export carton',
    image: STITCH_IMAGES.messengerBagStudio,
    imageAlt: 'Distressed saddle tan oil-tanned buffalo leather crossbody messenger satchel with brass buckles',
  },

  // Accessories
  {
    id: 'ac-travel-set',
    sku: 'RLC-AC-601',
    categoryId: 'accessories',
    categoryLabel: 'Leather Accessories',
    name: 'Passport Sleeve & Luggage Tag Set',
    leatherGrade: 'Full-Grain Cowhide',
    summary:
      'Corporate gifting and boutique travel duo crafted with turned edges, boarding-pass slot, and privacy-flap tag.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: 'Passport: 14 × 10 cm · Tag: 11 × 7 cm',
    thickness: '1.2 mm fine-grain cowhide',
    hardware: 'Solid brass buckle on luggage tag strap',
    lining: 'Soft suede or moire silk lining',
    colors: ['Saddle Tan', 'Navy', 'Espresso', 'Black'],
    oemOptions: ['Gold Foil Monogram', 'Blind Deboss', 'Presentation Gift Box'],
    packingSpec: 'Paired inside velvet-lined rigid presentation box',
    image: STITCH_IMAGES.passportHolderStudio,
    imageAlt: 'Dark brown full-grain leather passport holder and luggage tag with contrast stitching',
  },
  {
    id: 'ac-watch-roll',
    sku: 'RLC-AC-604',
    categoryId: 'accessories',
    categoryLabel: 'Leather Accessories',
    name: 'Three-Slot Travel Watch Roll',
    leatherGrade: 'Top-Grain Leather',
    summary:
      'Structured cylindrical watch case with removable snap-out suede cushions and concealed brass snap closures.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: '22 × 10 × 8 cm',
    thickness: '1.4 mm structured pebbled cowhide',
    hardware: 'Custom brass snap fasteners',
    lining: 'Anti-scratch ultra-soft suede cushion interior',
    colors: ['Cognac / Sand Suede', 'Espresso / Taupe', 'Black / Charcoal'],
    oemOptions: ['Custom Snap Engraving', 'Foil Logo Stamp', 'Rigid Luxury Box'],
    packingSpec: 'Individual dust pouch + rigid outer box + export master carton',
    image: STITCH_IMAGES.watchRollStudio,
    imageAlt: 'Dark brown pebbled cowhide three-slot leather travel watch roll with suede cushions',
  },
  {
    id: 'ac-valet-desk-set',
    sku: 'RLC-AC-608',
    categoryId: 'accessories',
    categoryLabel: 'Leather Accessories',
    name: 'Executive Valet Tray & Desk Mat',
    leatherGrade: 'Vegetable-Tanned Buffalo',
    summary:
      'Corner-snapped leather valet tray paired with a double-sided stitched desk blotter for hospitality and gifting.',
    moq: 'MOQ: 100 PCS',
    moqQty: 100,
    unitLabel: 'PCS',
    leadTime: '25–30 Days',
    dimensions: 'Tray: 20 × 20 cm · Mat: 80 × 40 cm',
    thickness: '2.0 mm firm-temper vegetable-tanned hide',
    hardware: 'Antique brass corner snaps',
    lining: 'Non-slip suede backing',
    colors: ['Saddle Tan', 'Espresso', 'Obsidian Black'],
    oemOptions: ['Hospitality Crest Embossing', 'Custom Size Specs', 'Gift Box'],
    packingSpec: 'Flat-packed with protective interleaf + export carton',
    image: STITCH_IMAGES.valetDeskStudio,
    imageAlt: 'Saddle tan vegetable-tanned leather snap-corner executive valet tray and stitched desk mat',
  },
];

export const LOOKBOOK_ITEMS = [
  {
    id: 'craft',
    spanFull: true,
    aspect: 'aspect-[16/9] max-h-[520px]',
    image: STITCH_IMAGES.craftWorkshop,
    alt: 'Master leather artisan hand-stitching saddle tan cowhide with brass awl and waxed thread',
    caption: 'Atelier bench craft — Precision hand-awl stitching and edge finishing on vegetable-tanned leather.',
  },
  {
    id: 'dopp-kit',
    spanFull: false,
    aspect: 'aspect-[4/3]',
    image: STITCH_IMAGES.doppKitStudio,
    alt: 'Dark brown pebbled full-grain leather travel dopp kit with brass zipper and snap pouch',
    caption:
      'Travel leatherwork — Dark brown pebbled cowhide dopp kit and snapped utility tray.',
  },
  {
    id: 'wallet',
    spanFull: false,
    aspect: 'aspect-[4/3]',
    image: STITCH_IMAGES.walletBlackBifold,
    alt: 'Black bifold genuine leather wallet showing precision perimeter stitching and burnished edges',
    caption: 'Small leather goods — Matte obsidian black bifold wallet with uniform edge burnish.',
  },
  {
    id: 'texture',
    spanFull: false,
    aspect: 'aspect-[4/3]',
    image: STITCH_IMAGES.leatherTexture,
    alt: 'Extreme close-up of genuine full-grain brown leather grain pores and waxed thread seam',
    caption:
      'Verified hide character — Close-up of genuine full-grain leather grain and waxed linen stitching.',
  },
];

export const MANUFACTURING_PILLARS = [
  {
    id: 'oem-private-label',
    index: '01',
    kicker: 'OEM & Private Label',
    title: 'Bespoke Brand Embossing',
    description:
      'Custom buyer logos via blind debossing, gold/silver foil stamping, custom hardware, bespoke linings, and branded dust bags or presentation boxes.',
    image: STITCH_IMAGES.oemPackaging,
    imageAlt: 'Hot-foil brass stamping machine embossing a gold logo onto a brown genuine leather wallet',
  },
  {
    id: 'quality-pillar',
    index: '02',
    kicker: 'Three-Step Quality Checking',
    title: 'Verified Hides & Hardware',
    description:
      'Every batch undergoes hide verification before cutting, in-line stitching tension checks, zipper and buckle testing, and final pre-dispatch inspection.',
    image: STITCH_IMAGES.qaStitching,
    imageAlt: 'Factory inspector hands measuring cognac brown leather hide with a dial thickness gauge beside brass buckles and zippers',
  },
  {
    id: 'export-shipping',
    index: '03',
    kicker: 'Export & Shipping',
    title: 'Global Air & Sea Freight',
    description:
      'Moisture-protected export cartons with individual dust-bag wrapping. Estimated delivery timeframe of 25–30 days, subject to order specifications and confirmation.',
    image: STITCH_IMAGES.exportLogistics,
    imageAlt: 'Stacked MADE IN INDIA brown corrugated export cartons on pallets inside an international logistics warehouse',
  },
];

export interface QualityStage {
  step: string;
  title: string;
  phase: string;
  summary: string;
  checkpoints: string[];
  metricLabel: string;
  metricValue: string;
}

export const QUALITY_INSPECTION_STAGES: QualityStage[] = [
  {
    step: '01',
    title: 'Raw Hide & Tannery Grading',
    phase: 'Pre-Cutting Stage',
    summary:
      'Every full-grain, top-grain, and vegetable-tanned batch sourced in Jajmau is sorted under daylight benches for grain consistency, natural scar avoidance, and uniform gauge before a single pattern is cut.',
    checkpoints: [
      'Digital thickness gauge verification across hide zones',
      'Dry & wet rub colorfastness check on drum-dyed lots',
      'Shade-matching across panels for multi-piece styles',
    ],
    metricLabel: 'Gauge Tolerance',
    metricValue: '±0.1 mm across panel',
  },
  {
    step: '02',
    title: 'In-Line Stitching & Hardware Audit',
    phase: 'Bench Assembly Stage',
    summary:
      'Master craftspeople and line supervisors inspect seam tension, skived fold geometry, and solid brass or YKK hardware installation at every assembly station rather than waiting until completion.',
    checkpoints: [
      'Bonded nylon & waxed linen stitch tension calibration',
      'Zipper track glide, snap retention, and buckle load checks',
      'Three-coat hand-painted & beeswax-burnished edge sealing',
    ],
    metricLabel: 'Stitch Standard',
    metricValue: '7–8 SPI uniform pitch',
  },
  {
    step: '03',
    title: 'Final Finishing & Pre-Dispatch Sign-Off',
    phase: 'Pre-Packing Stage',
    summary:
      'Completed goods undergo 100% piece-by-piece visual inspection for logo embossing crispness, lining cleanliness, and dimensional accuracy prior to individual dust-bagging and export carton sealing.',
    checkpoints: [
      'Blind deboss & foil stamp alignment verification',
      'Acid-free tissue stuffing, silica desiccant & dust-bag check',
      '5-ply moisture-barrier master carton weight & seal audit',
    ],
    metricLabel: 'Inspection Scope',
    metricValue: '100% piece-by-piece',
  },
];

export const QUALITY_TOLERANCES = [
  { label: 'Stitch Density', value: '7–8 SPI' },
  { label: 'Edge Sealing', value: '3-Coat Burnish' },
  { label: 'Hardware Check', value: 'Cycle & Pull Tested' },
  { label: 'Export Packing', value: '5-Ply Moisture Sealed' },
];

export const OEM_STAGES: QualityStage[] = [
  {
    step: '01',
    title: 'Logo Debossing, Foil & Custom Hardware',
    phase: 'Brand Identity Integration',
    summary:
      'Custom brass dies crafted to your exact vector artwork for crisp blind debossing, matte gold/silver foil stamping, or engraved metal nameplates and custom-cast zipper pulls.',
    checkpoints: [
      'Deep-relief heated brass dies for vegetable-tanned & cowhide panels',
      'Nickel-free brushed brass, antique silver, or matte gunmetal hardware',
      'Custom woven neck & care labels with country-of-origin compliance',
    ],
    metricLabel: 'Hardware Finish',
    metricValue: 'Nickel-free / Custom Cast',
  },
  {
    step: '02',
    title: 'Pattern Grading, Hides & Custom Linings',
    phase: 'Material Specification',
    summary:
      'Develop directly from your tech pack or adapt our six core collections with bespoke Pantone colour dyeing, custom interior pocket layouts, RFID shielding, and branded jacquard or cotton twill linings.',
    checkpoints: [
      'Full-grain cowhide, top-grain, buffalo & aniline lambskin options',
      'Pantone-matched drum dyeing and hand-burnished heritage finishes',
      'Proto sample turnaround prior to locking bulk production patterns',
    ],
    metricLabel: 'Initial OEM MOQ',
    metricValue: '100 pcs per style',
  },
  {
    step: '03',
    title: 'Private-Label Packaging & Retail Readiness',
    phase: 'Presentation & Boxing',
    summary:
      'Deliver retail-ready units packed in custom-printed cotton dust bags, velvet-lined rigid presentation boxes, branded tissue wraps, and barcode/SKU master carton labelling.',
    checkpoints: [
      'Drawstring organic cotton dust covers with single-colour print',
      'Two-piece rigid gift boxes for wallets, belts & small leather goods',
      'Retail barcode stickers & buyer-specified carton markings',
    ],
    metricLabel: 'Packaging Spec',
    metricValue: 'Retail & E-Com Ready',
  },
];

export const OEM_BENCHMARKS = [
  { label: 'Initial MOQ', value: '100 PCS / Style' },
  { label: 'Branding Methods', value: 'Deboss · Foil · Metal' },
  { label: 'Hide Options', value: 'Cow · Buffalo · Lamb' },
  { label: 'Sampling', value: 'Pre-Bulk Prototype' },
];

export const EXPORT_STAGES: QualityStage[] = [
  {
    step: '01',
    title: 'Air Freight — Express & Boutique Consignments',
    phase: 'Rapid Global Transit',
    summary:
      'Coordinated air cargo dispatch via New Delhi (DEL) and Lucknow corridors for time-sensitive seasonal launches, boutique drops, and initial 100–500 piece runs to the USA, UK, Europe, and Dubai.',
    checkpoints: [
      'Door-to-airport or door-to-door courier & air cargo consolidation',
      'Moisture-barrier poly inner liners with food-grade silica desiccants',
      'Complete commercial invoice, packing list & Certificate of Origin',
    ],
    metricLabel: 'Air Transit Window',
    metricValue: '5–8 Days Post-Dispatch',
  },
  {
    step: '02',
    title: 'Sea Freight — LCL & Full Container Volume',
    phase: 'Cost-Optimised Bulk Supply',
    summary:
      'Palletised LCL and 20ft/40ft FCL sea freight coordination through ICD Kanpur and Mundra/Nhava Sheva ports for multi-thousand-piece retail and distributor programmes.',
    checkpoints: [
      'Heavy-duty 5-ply double-wall corrugated master export cartons',
      'Corner edge protectors, strapping & humidity-controlled stuffing',
      'Direct coordination with buyer-nominated freight forwarders (FOB / CIF)',
    ],
    metricLabel: 'Production Capacity',
    metricValue: 'Flexible & Scalable',
  },
  {
    step: '03',
    title: 'Export Documentation & Compliance',
    phase: 'Customs Clearance',
    summary:
      'Structured export paperwork prepared accurately for smooth customs clearance across US CBP, UK HMRC, EU customs, GCC/Dubai ports, and pan-India GST bulk billing.',
    checkpoints: [
      'Harmonised HS Code classification & non-endangered hide declarations',
      'Certificate of Origin, Packing List & Proforma / Commercial Invoices',
      'Pre-shipment photo & weight verification sent before port handover',
    ],
    metricLabel: 'Lead Time (Prod.)',
    metricValue: '25–30 Days Standard',
  },
];

export const EXPORT_BENCHMARKS = [
  { label: 'Production Window', value: '25–30 Days' },
  { label: 'Target Markets', value: 'USA · UK · EU · UAE' },
  { label: 'Freight Modes', value: 'Air & Sea (FOB/CIF)' },
  { label: 'Payment Terms', value: 'T/T · L/C (Proforma)' },
];

export const KANPUR_HIGHLIGHTS = [
  { label: 'Origin District', value: 'Jajmau, Kanpur' },
  { label: 'Core Material', value: '100% Genuine Leather' },
  { label: 'B2B Desk', value: 'Direct Factory Supply' },
];

export const PARTNER_COMMITMENTS = [
  {
    icon: 'forum',
    title: 'Direct Factory Desk',
    description:
      'Work directly with our Jajmau production and export team via WhatsApp and email—no middlemen delays.',
  },
  {
    icon: 'verified',
    title: 'Genuine Leather Sourcing',
    description:
      'Full-grain, top-grain, and vegetable-tanned hides sourced and verified in Kanpur prior to cutting.',
  },
  {
    icon: 'design_services',
    title: 'Private-Label Craft',
    description:
      'Tailored colours, dimensions, custom metal hardware, logo embossing, and branded packaging.',
  },
  {
    icon: 'inventory_2',
    title: 'Clear MOQ Structure',
    description:
      'Accessible 100-piece initial MOQ, clearly scoped to your chosen product specifications and confirmation.',
  },
  {
    icon: 'fact_check',
    title: 'Three-Step Inspection',
    description:
      'Structured inspection of hides, stitching, zippers, buckles, and finishing before cartons are sealed.',
  },
  {
    icon: 'flight_takeoff',
    title: 'Global Export Freight',
    description:
      'Air and sea freight coordination to the USA, UK, Europe, Dubai, and pan-India bulk destinations.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is your minimum order quantity (MOQ)?',
    answer:
      'Our initial MOQ is 100 pieces per style, subject to product specifications, leather availability, and final order confirmation.',
  },
  {
    question: 'Can I order product samples before placing a bulk order?',
    answer:
      'Yes. Sample development is available upon request so you can evaluate leather grain, stitching, and hardware quality prior to bulk production. Sample terms and courier charges are confirmed during quotation.',
  },
  {
    question: 'Do you offer private-label and OEM manufacturing?',
    answer:
      'Yes. We manufacture under your brand name with custom embossed or foil-stamped logos, custom woven labels, hardware finishes, and custom export packaging.',
  },
  {
    question: 'Can I customise colours, sizes, and leather materials?',
    answer:
      'Yes. We offer custom colour dyeing, dimension adjustments, and material choices across full-grain, top-grain, buffalo, cowhide, and lambskin leather.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'Accepted international B2B payment terms (such as wire transfer / T/T or Letter of Credit) are confirmed directly on your formal Proforma Invoice. Payment terms confirmed upon quotation.',
  },
  {
    question: 'Do you ship internationally via both air and sea freight?',
    answer:
      'Yes. We ship to the USA, UK, Europe, and Dubai (as well as pan-India) via both air freight for urgent consignments and sea freight for larger volume orders.',
  },
  {
    question: 'What is the estimated delivery timeframe?',
    answer:
      'Our estimated production and dispatch timeframe is 25–30 days, subject to order volume, customisation complexity, and final confirmation.',
  },
];
