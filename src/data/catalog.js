import { slugify } from '../lib/format.js'

/* ---------------------------------------------------------------------------
 * DEMO DATA — sample catalogue used by this front-end prototype.
 * Shapes mirror the Mongoose models in the PRD (§8) so the data layer can be
 * swapped for real API calls later. No public selling price is stored anywhere.
 * ------------------------------------------------------------------------- */

const variant = (sku, ram, storage, color, availability, showIndividually = false) => ({
  id: sku,
  sku,
  ram,
  storage,
  color,
  availability,
  showIndividually,
  isActive: true,
  updatedAt: '2026-12-03',
})

const product = (data) => ({
  isActive: true,
  isFeatured: false,
  image: `/products/${data.slug}.jpg`,
  ...data,
})

export const categories = [
  {
    id: 'smartphones',
    name: 'Smartphones',
    slug: 'smartphones',
    description: 'Flagships, camera phones and everyday workhorses.',
    isActive: true,
  },
  {
    id: 'tablets',
    name: 'Tablets',
    slug: 'tablets',
    description: 'For study, sketching, streaming and everything between.',
    isActive: true,
  },
]

export const brands = [
  {
    id: 'apple',
    name: 'Apple',
    slug: 'apple',
    monogram: 'A',
    accent: '#8e8b84',
    description: 'iPhone and iPad, backed by India warranty and same-day setup help.',
    isActive: true,
  },
  {
    id: 'samsung',
    name: 'Samsung',
    slug: 'samsung',
    monogram: 'S',
    accent: '#2d4a8a',
    description: 'Galaxy S series, foldables and tablets with generous exchange offers.',
    isActive: true,
  },
  {
    id: 'oneplus',
    name: 'OnePlus',
    slug: 'oneplus',
    monogram: '1+',
    accent: '#d1342c',
    description: 'Fast charging, clean software and the flagship killer lineage.',
    isActive: true,
  },
  {
    id: 'xiaomi',
    name: 'Xiaomi',
    slug: 'xiaomi',
    monogram: 'Mi',
    accent: '#d1651f',
    description: 'Leica-tuned cameras and value-packed everyday devices.',
    isActive: true,
  },
  {
    id: 'redmi',
    name: 'Redmi',
    slug: 'redmi',
    monogram: 'R',
    accent: '#1f6b4a',
    description: 'Big batteries and bright displays at accessible price points.',
    isActive: true,
  },
  {
    id: 'vivo',
    name: 'Vivo',
    slug: 'vivo',
    monogram: 'V',
    accent: '#2b5fa8',
    description: 'Zeiss optics and slim designs for portrait photography.',
    isActive: true,
  },
  {
    id: 'oppo',
    name: 'Oppo',
    slug: 'oppo',
    monogram: 'O',
    accent: '#2f7d5a',
    description: 'Portrait-first cameras with rapid SuperVOOC charging.',
    isActive: true,
  },
  {
    id: 'realme',
    name: 'Realme',
    slug: 'realme',
    monogram: 'r',
    accent: '#b08a14',
    description: 'Bold designs and periscope zoom at mid-range prices.',
    isActive: true,
  },
  {
    id: 'motorola',
    name: 'Motorola',
    slug: 'motorola',
    monogram: 'M',
    accent: '#4c6b8a',
    description: 'Curved pOLED displays and a near-stock Android experience.',
    isActive: true,
  },
  {
    id: 'nothing',
    name: 'Nothing',
    slug: 'nothing',
    monogram: 'N',
    accent: '#3b3b3b',
    description: 'Transparent design, Glyph lights and a distinctive interface.',
    isActive: true,
  },
]

export const products = [
  product({
    id: 'p-iphone-15-pro',
    name: 'iPhone 15 Pro',
    slug: 'iphone-15-pro',
    sku: 'APL-15P',
    brandId: 'apple',
    categoryId: 'smartphones',
    description:
      'Titanium body, the A17 Pro chip and a 48MP main camera with second-generation sensor-shift stabilisation. The USB-C port, Action button and always-on display round out the most durable Pro iPhone yet.',
    highlights: ['Titanium frame', 'A17 Pro chip', '48MP ProRAW', 'USB-C'],
    specs: {
      display: '6.1" Super Retina XDR, 120Hz',
      processor: 'Apple A17 Pro',
      ram: '8 GB',
      storage: '128 / 256 / 512 GB',
      rearCamera: '48MP + 12MP + 12MP',
      frontCamera: '12MP TrueDepth',
      battery: '3,274 mAh',
      os: 'iOS 17',
      network: '5G',
      weight: '187 g',
    },
    variants: [
      variant('IP15P-128-NT', '8 GB', '128 GB', 'Natural Titanium', 'in_stock'),
      variant('IP15P-256-NT', '8 GB', '256 GB', 'Natural Titanium', 'in_stock'),
      variant('IP15P-256-BT', '8 GB', '256 GB', 'Blue Titanium', 'limited_stock'),
      variant('IP15P-512-BT', '8 GB', '512 GB', 'Black Titanium', 'contact_store', true),
    ],
    isFeatured: true,
    createdAt: '2026-11-28',
  }),
  product({
    id: 'p-iphone-15',
    name: 'iPhone 15',
    slug: 'iphone-15',
    sku: 'APL-15',
    brandId: 'apple',
    categoryId: 'smartphones',
    description:
      'The 48MP main camera, Dynamic Island and USB-C arrive in the standard iPhone. A16 Bionic keeps everyday apps quick, and the colour-infused back glass is tough enough for daily use.',
    highlights: ['Dynamic Island', '48MP main camera', 'USB-C', 'A16 Bionic'],
    specs: {
      display: '6.1" Super Retina XDR, 60Hz',
      processor: 'Apple A16 Bionic',
      ram: '6 GB',
      storage: '128 / 256 GB',
      rearCamera: '48MP + 12MP',
      frontCamera: '12MP TrueDepth',
      battery: '3,349 mAh',
      os: 'iOS 17',
      network: '5G',
      weight: '171 g',
    },
    variants: [
      variant('IP15-128-BL', '6 GB', '128 GB', 'Blue', 'in_stock'),
      variant('IP15-128-PK', '6 GB', '128 GB', 'Pink', 'limited_stock'),
      variant('IP15-256-BK', '6 GB', '256 GB', 'Black', 'in_stock'),
    ],
    isFeatured: true,
    createdAt: '2026-11-20',
  }),
  product({
    id: 'p-galaxy-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    slug: 'galaxy-s24-ultra',
    sku: 'SAM-S24U',
    brandId: 'samsung',
    categoryId: 'smartphones',
    description:
      'A titanium flagship built around a 200MP camera, a built-in S Pen and Galaxy AI tools for translation and photo editing. The flat 6.8" QHD+ panel is one of the brightest on any phone.',
    highlights: ['S Pen included', '200MP camera', 'Galaxy AI', 'Titanium frame'],
    specs: {
      display: '6.8" QHD+ Dynamic AMOLED 2X, 120Hz',
      processor: 'Snapdragon 8 Gen 3 for Galaxy',
      ram: '12 GB',
      storage: '256 / 512 GB',
      rearCamera: '200MP + 50MP + 12MP + 10MP',
      frontCamera: '12MP',
      battery: '5,000 mAh',
      os: 'Android 14, One UI 6.1',
      network: '5G',
      weight: '232 g',
    },
    variants: [
      variant('S24U-256-TG', '12 GB', '256 GB', 'Titanium Gray', 'in_stock'),
      variant('S24U-512-TG', '12 GB', '512 GB', 'Titanium Gray', 'limited_stock'),
      variant('S24U-512-TV', '12 GB', '512 GB', 'Titanium Violet', 'in_stock'),
    ],
    isFeatured: true,
    createdAt: '2026-11-30',
  }),
  product({
    id: 'p-galaxy-s24',
    name: 'Samsung Galaxy S24',
    slug: 'galaxy-s24',
    sku: 'SAM-S24',
    brandId: 'samsung',
    categoryId: 'smartphones',
    description:
      'Compact, bright and quick. The 6.2" AMOLED screen hits 2,600 nits, and Galaxy AI handles live translation, circle-to-search and generative edits on the device.',
    highlights: ['Compact flagship', 'Galaxy AI', '7 years of updates'],
    specs: {
      display: '6.2" FHD+ Dynamic AMOLED 2X, 120Hz',
      processor: 'Exynos 2400',
      ram: '8 GB',
      storage: '256 GB',
      rearCamera: '50MP + 12MP + 10MP',
      frontCamera: '12MP',
      battery: '4,000 mAh',
      os: 'Android 14, One UI 6.1',
      network: '5G',
      weight: '167 g',
    },
    variants: [
      variant('S24-256-OB', '8 GB', '256 GB', 'Onyx Black', 'in_stock'),
      variant('S24-256-CV', '8 GB', '256 GB', 'Cobalt Violet', 'out_of_stock'),
    ],
    createdAt: '2026-11-18',
  }),
  product({
    id: 'p-oneplus-12',
    name: 'OnePlus 12',
    slug: 'oneplus-12',
    sku: '1PL-12',
    brandId: 'oneplus',
    categoryId: 'smartphones',
    description:
      'A 2K LTPO display, Snapdragon 8 Gen 3 and 100W wired charging. The Hasselblad camera system adds a 64MP periscope telephoto for concert and portrait shots.',
    highlights: ['100W charging', 'Hasselblad camera', '2K LTPO display'],
    specs: {
      display: '6.82" QHD+ LTPO AMOLED, 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      ram: '12 / 16 GB',
      storage: '256 / 512 GB',
      rearCamera: '50MP + 64MP + 48MP',
      frontCamera: '32MP',
      battery: '5,400 mAh',
      os: 'Android 14, OxygenOS 14',
      network: '5G',
      weight: '220 g',
    },
    variants: [
      variant('OP12-256-FE', '12 GB', '256 GB', 'Flowy Emerald', 'in_stock'),
      variant('OP12-512-FE', '16 GB', '512 GB', 'Flowy Emerald', 'limited_stock'),
      variant('OP12-256-BK', '12 GB', '256 GB', 'Silky Black', 'in_stock'),
    ],
    isFeatured: true,
    createdAt: '2026-12-01',
  }),
  product({
    id: 'p-xiaomi-14',
    name: 'Xiaomi 14',
    slug: 'xiaomi-14',
    sku: 'XMI-14',
    brandId: 'xiaomi',
    categoryId: 'smartphones',
    description:
      'Leica optics in a body you can actually use one-handed. The 1/1.31" main sensor and 75mm floating telephoto make this a serious street photography phone.',
    highlights: ['Leica Summilux', 'Compact body', '90W charging'],
    specs: {
      display: '6.36" LTPO AMOLED, 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      ram: '12 GB',
      storage: '256 GB',
      rearCamera: '50MP + 50MP + 50MP Leica',
      frontCamera: '32MP',
      battery: '4,610 mAh',
      os: 'Android 14, HyperOS',
      network: '5G',
      weight: '193 g',
    },
    variants: [
      variant('XM14-256-BK', '12 GB', '256 GB', 'Black', 'in_stock'),
      variant('XM14-256-JG', '12 GB', '256 GB', 'Jade Green', 'limited_stock'),
    ],
    createdAt: '2026-11-26',
  }),
  product({
    id: 'p-redmi-note-13-pro-plus',
    name: 'Redmi Note 13 Pro+ 5G',
    slug: 'redmi-note-13-pro-plus',
    sku: 'RMI-N13PP',
    brandId: 'redmi',
    categoryId: 'smartphones',
    description:
      'A 200MP camera, curved AMOLED display and IP68 rating at a mid-range price. 120W HyperCharge fills the battery in under twenty minutes.',
    highlights: ['200MP camera', 'IP68', '120W charging'],
    specs: {
      display: '6.67" 1.5K curved AMOLED, 120Hz',
      processor: 'MediaTek Dimensity 7200 Ultra',
      ram: '8 / 12 GB',
      storage: '256 / 512 GB',
      rearCamera: '200MP + 8MP + 2MP',
      frontCamera: '16MP',
      battery: '5,000 mAh',
      os: 'Android 13, MIUI 14',
      network: '5G',
      weight: '204 g',
    },
    variants: [
      variant('N13PP-256-FB', '8 GB', '256 GB', 'Fusion Black', 'limited_stock'),
      variant('N13PP-512-CP', '12 GB', '512 GB', 'Coral Purple', 'out_of_stock'),
    ],
    createdAt: '2026-11-12',
  }),
  product({
    id: 'p-vivo-x100',
    name: 'Vivo X100',
    slug: 'vivo-x100',
    sku: 'VIV-X100',
    brandId: 'vivo',
    categoryId: 'smartphones',
    description:
      'A Zeiss-branded triple camera with a 64MP telephoto, plus the Dimensity 9300 for sustained performance. The 5,000 mAh cell charges at 120W.',
    highlights: ['Zeiss telephoto', 'Dimensity 9300', '120W charging'],
    specs: {
      display: '6.78" 1.5K LTPO AMOLED, 120Hz',
      processor: 'MediaTek Dimensity 9300',
      ram: '12 GB',
      storage: '256 GB',
      rearCamera: '50MP + 64MP + 50MP Zeiss',
      frontCamera: '32MP',
      battery: '5,000 mAh',
      os: 'Android 14, Funtouch OS 14',
      network: '5G',
      weight: '206 g',
    },
    variants: [
      variant('X100-256-AB', '12 GB', '256 GB', 'Asteroid Black', 'in_stock'),
      variant('X100-256-DB', '12 GB', '256 GB', 'Dusk Blue', 'contact_store'),
    ],
    createdAt: '2026-11-22',
  }),
  product({
    id: 'p-oppo-reno-11-pro',
    name: 'Oppo Reno 11 Pro',
    slug: 'oppo-reno-11-pro',
    sku: 'OPP-R11P',
    brandId: 'oppo',
    categoryId: 'smartphones',
    description:
      'Portrait photography is the focus here, with a 50MP main sensor and 32MP telephoto tuned for skin tones. Slim enough to disappear in a pocket.',
    highlights: ['Portrait telephoto', 'Slim 7.5mm body', '80W charging'],
    specs: {
      display: '6.7" FHD+ AMOLED, 120Hz',
      processor: 'MediaTek Dimensity 8200',
      ram: '8 GB',
      storage: '256 GB',
      rearCamera: '50MP + 32MP + 8MP',
      frontCamera: '32MP',
      battery: '4,600 mAh',
      os: 'Android 14, ColorOS 14',
      network: '5G',
      weight: '181 g',
    },
    variants: [
      variant('R11P-256-PW', '8 GB', '256 GB', 'Pearl White', 'in_stock'),
      variant('R11P-256-RB', '8 GB', '256 GB', 'Rock Grey', 'limited_stock'),
    ],
    createdAt: '2026-11-15',
  }),
  product({
    id: 'p-realme-12-pro-plus',
    name: 'Realme 12 Pro+ 5G',
    slug: 'realme-12-pro-plus',
    sku: 'RLM-12PP',
    brandId: 'realme',
    categoryId: 'smartphones',
    description:
      'A periscope telephoto at a price where you normally compromise. The curved AMOLED panel and vegan-leather finish give it a look well above its class.',
    highlights: ['Periscope zoom', 'Curved AMOLED', 'Leather finish'],
    specs: {
      display: '6.7" FHD+ curved AMOLED, 120Hz',
      processor: 'Snapdragon 7s Gen 2',
      ram: '8 GB',
      storage: '256 GB',
      rearCamera: '50MP + 64MP periscope + 8MP',
      frontCamera: '32MP',
      battery: '5,000 mAh',
      os: 'Android 14, realme UI 5.0',
      network: '5G',
      weight: '196 g',
    },
    variants: [
      variant('R12PP-256-SB', '8 GB', '256 GB', 'Submarine Blue', 'in_stock'),
      variant('R12PP-256-NB', '8 GB', '256 GB', 'Navigator Beige', 'out_of_stock'),
    ],
    createdAt: '2026-11-08',
  }),
  product({
    id: 'p-nothing-phone-2a',
    name: 'Nothing Phone (2a)',
    slug: 'nothing-phone-2a',
    sku: 'NTH-2A',
    brandId: 'nothing',
    categoryId: 'smartphones',
    description:
      'The transparent back and Glyph interface make this instantly recognisable. A 50MP dual camera and 5,000 mAh battery keep the fundamentals strong.',
    highlights: ['Glyph interface', 'Transparent design', 'Clean Nothing OS'],
    specs: {
      display: '6.7" FHD+ AMOLED, 120Hz',
      processor: 'MediaTek Dimensity 7200 Pro',
      ram: '8 / 12 GB',
      storage: '128 / 256 GB',
      rearCamera: '50MP + 50MP',
      frontCamera: '32MP',
      battery: '5,000 mAh',
      os: 'Android 14, Nothing OS 2.5',
      network: '5G',
      weight: '190 g',
    },
    variants: [
      variant('N2A-128-BK', '8 GB', '128 GB', 'Black', 'in_stock'),
      variant('N2A-256-MK', '12 GB', '256 GB', 'Milk', 'limited_stock'),
    ],
    isFeatured: true,
    createdAt: '2026-12-02',
  }),
  product({
    id: 'p-motorola-edge-50-pro',
    name: 'Motorola Edge 50 Pro',
    slug: 'motorola-edge-50-pro',
    sku: 'MOT-E50P',
    brandId: 'motorola',
    categoryId: 'smartphones',
    description:
      'A 144Hz pOLED display, 125W charging and Pantone-validated colour. One of the few mid-range phones that still ships with near-stock Android.',
    highlights: ['144Hz pOLED', '125W charging', 'Pantone colour'],
    specs: {
      display: '6.7" 1.5K pOLED, 144Hz',
      processor: 'Snapdragon 7 Gen 3',
      ram: '8 GB',
      storage: '256 GB',
      rearCamera: '50MP + 10MP + 13MP',
      frontCamera: '50MP',
      battery: '4,500 mAh',
      os: 'Android 14',
      network: '5G',
      weight: '186 g',
    },
    variants: [
      variant('E50P-256-LL', '8 GB', '256 GB', 'Luxe Lavender', 'limited_stock'),
      variant('E50P-256-BB', '8 GB', '256 GB', 'Black Beauty', 'in_stock'),
    ],
    createdAt: '2026-11-10',
  }),
  product({
    id: 'p-ipad-air-m2',
    name: 'iPad Air (M2)',
    slug: 'ipad-air-m2',
    sku: 'APL-IPADAIR',
    brandId: 'apple',
    categoryId: 'tablets',
    description:
      'The M2 chip makes the Air fast enough for editing and illustration, while the 11" Liquid Retina display stays light enough to carry all day. Works with Apple Pencil Pro and the Magic Keyboard.',
    highlights: ['M2 chip', 'Apple Pencil Pro support', 'Landscape front camera'],
    specs: {
      display: '11" Liquid Retina, 60Hz',
      processor: 'Apple M2',
      ram: '8 GB',
      storage: '128 / 256 GB',
      rearCamera: '12MP',
      frontCamera: '12MP landscape',
      battery: '28.93 Wh, up to 10 hours',
      os: 'iPadOS 17',
      network: 'Wi-Fi',
      weight: '460 g',
    },
    variants: [
      variant('IPADAIR-128-SG', '8 GB', '128 GB', 'Space Grey', 'in_stock'),
      variant('IPADAIR-256-BL', '8 GB', '256 GB', 'Blue', 'limited_stock'),
    ],
    isFeatured: true,
    createdAt: '2026-11-29',
  }),
  product({
    id: 'p-ipad-10th-gen',
    name: 'iPad (10th generation)',
    slug: 'ipad-10th-gen',
    sku: 'APL-IPAD10',
    brandId: 'apple',
    categoryId: 'tablets',
    description:
      'The everyday iPad: a 10.9" Liquid Retina display, USB-C and a landscape front camera for video calls. Ideal for classes, notes and streaming.',
    highlights: ['10.9" display', 'USB-C', 'Landscape camera'],
    specs: {
      display: '10.9" Liquid Retina, 60Hz',
      processor: 'Apple A14 Bionic',
      ram: '4 GB',
      storage: '64 / 256 GB',
      rearCamera: '12MP',
      frontCamera: '12MP landscape',
      battery: '28.6 Wh, up to 10 hours',
      os: 'iPadOS 17',
      network: 'Wi-Fi',
      weight: '477 g',
    },
    variants: [
      variant('IPAD10-64-BL', '4 GB', '64 GB', 'Blue', 'in_stock'),
      variant('IPAD10-256-SL', '4 GB', '256 GB', 'Silver', 'contact_store'),
    ],
    createdAt: '2026-11-05',
  }),
  product({
    id: 'p-galaxy-tab-s9-fe',
    name: 'Samsung Galaxy Tab S9 FE',
    slug: 'galaxy-tab-s9-fe',
    sku: 'SAM-TABS9FE',
    brandId: 'samsung',
    categoryId: 'tablets',
    description:
      'An S Pen is included, the 10.9" display is bright enough for balconies, and the 8,000 mAh battery lasts through a full day of notes and lectures.',
    highlights: ['S Pen included', 'IP68 rated', '8,000 mAh'],
    specs: {
      display: '10.9" WUXGA+ TFT, 90Hz',
      processor: 'Exynos 1380',
      ram: '6 GB',
      storage: '128 GB',
      rearCamera: '8MP',
      frontCamera: '12MP ultrawide',
      battery: '8,000 mAh',
      os: 'Android 13, One UI 5.1',
      network: 'Wi-Fi',
      weight: '523 g',
    },
    variants: [
      variant('TABS9FE-128-MT', '6 GB', '128 GB', 'Mint', 'in_stock'),
      variant('TABS9FE-128-GR', '6 GB', '128 GB', 'Grey', 'out_of_stock'),
    ],
    createdAt: '2026-10-28',
  }),
  product({
    id: 'p-oneplus-pad',
    name: 'OnePlus Pad',
    slug: 'oneplus-pad',
    sku: '1PL-PAD',
    brandId: 'oneplus',
    categoryId: 'tablets',
    description:
      'A 144Hz display with a 7:5 aspect ratio that reads like a book. The Dimensity 9000 and 9,510 mAh battery make it a strong pick for entertainment.',
    highlights: ['144Hz display', '9,510 mAh', '67W charging'],
    specs: {
      display: '11.61" 2.8K LCD, 144Hz',
      processor: 'MediaTek Dimensity 9000',
      ram: '8 GB',
      storage: '128 GB',
      rearCamera: '13MP',
      frontCamera: '8MP',
      battery: '9,510 mAh',
      os: 'Android 13, OxygenOS 13.2',
      network: 'Wi-Fi',
      weight: '552 g',
    },
    variants: [variant('OPPAD-128-HG', '8 GB', '128 GB', 'Halo Green', 'limited_stock')],
    createdAt: '2026-11-02',
  }),
]

export const offers = [
  {
    id: 'o-festive-exchange',
    title: 'Festive exchange bonus',
    slug: 'festive-exchange',
    description:
      'Bring any working smartphone and get an extra exchange bonus on selected flagships. Our team will evaluate your device in store while you compare options.',
    applicableBrandIds: ['apple', 'samsung'],
    applicableProductIds: ['p-iphone-15-pro', 'p-iphone-15', 'p-galaxy-s24-ultra', 'p-galaxy-s24'],
    startDate: '2026-11-15',
    endDate: '2027-01-05',
    isActive: true,
    accent: '#c1272d',
  },
  {
    id: 'o-tablet-season',
    title: 'Tablet season',
    slug: 'tablet-season',
    description:
      'A free protective cover with every tablet purchased this season, while stocks last. Ask for the study bundle if you are buying for school or college.',
    applicableBrandIds: ['apple', 'samsung', 'oneplus'],
    applicableProductIds: [],
    startDate: '2026-11-01',
    endDate: '2027-01-15',
    isActive: true,
    accent: '#a67c2e',
  },
  {
    id: 'o-student',
    title: 'Student discount',
    slug: 'student-discount',
    description:
      'Show a valid student ID at the counter for an additional discount on any smartphone. One discount per student, applicable on the same day of purchase.',
    applicableBrandIds: [],
    applicableProductIds: [],
    startDate: '2026-10-01',
    endDate: '2027-03-31',
    isActive: true,
    accent: '#8c1319',
  },
  {
    id: 'o-diwali-2026',
    title: 'Diwali camera carnival',
    slug: 'diwali-camera-carnival',
    description:
      'A festive camera bundle with selected Vivo and Oppo devices. This offer has run its course and is kept in the data to verify expiry rules.',
    applicableBrandIds: ['vivo', 'oppo'],
    applicableProductIds: [],
    startDate: '2026-10-10',
    endDate: '2026-11-10',
    isActive: true,
    accent: '#8a6414',
  },
]

export const store = {
  name: 'Khazana Plus',
  legalName: 'Khazana Plus (Demo Showroom)',
  tagline: 'Multi-brand smartphone & tablet showroom',
  addressLine1: 'Shop 14, Ground Floor, Crystal Plaza',
  addressLine2: 'MG Road, Indore, Madhya Pradesh 452001',
  city: 'Indore',
  phone: '+91 98765 43210',
  whatsappNumber: '919876543210',
  email: 'hello@khazanamobiles.example',
  openingHours: [
    { days: 'Monday – Saturday', hours: '10:30 – 21:00' },
    { days: 'Sunday', hours: '11:00 – 20:00' },
    { days: 'Public holidays', hours: '12:00 – 19:00' },
  ],
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=MG+Road+Indore+Madhya+Pradesh',
  established: '1999',
  note: 'Demo catalogue — all devices, availability and offers are sample data.',
}

/* ------------------------------- selectors ------------------------------- */

const activeProducts = products.filter((p) => p.isActive)

export const getBrand = (idOrSlug) =>
  brands.find((b) => b.id === idOrSlug || b.slug === idOrSlug)

export const getCategory = (idOrSlug) =>
  categories.find((c) => c.id === idOrSlug || c.slug === idOrSlug)

export const getProduct = (slug) => activeProducts.find((p) => p.slug === slug)

export const getBrandProducts = (brandId) =>
  activeProducts.filter((p) => p.brandId === brandId)

export const getBrandProductCount = (brandId) => getBrandProducts(brandId).length

export const getRelatedProducts = (product, limit = 4) =>
  activeProducts
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, limit)

export const isOfferLive = (offer, now = new Date()) =>
  offer.isActive &&
  new Date(offer.startDate) <= now &&
  new Date(offer.endDate) >= now

export const getLiveOffers = (now = new Date()) => offers.filter((o) => isOfferLive(o, now))

export const getOffersForProduct = (product, now = new Date()) =>
  getLiveOffers(now).filter(
    (offer) =>
      (offer.applicableProductIds.length === 0 ||
        offer.applicableProductIds.includes(product.id)) &&
      (offer.applicableBrandIds.length === 0 ||
        offer.applicableBrandIds.includes(product.brandId)),
  )

export const getVariants = (product) =>
  (product?.variants ?? []).filter((v) => v.isActive !== false)

export const getRamOptions = (product) =>
  [...new Set(getVariants(product).map((v) => v.ram))]

export const getStorageOptions = (product, ram) =>
  [
    ...new Set(
      getVariants(product)
        .filter((v) => !ram || v.ram === ram)
        .map((v) => v.storage),
    ),
  ]

export const getColorOptions = (product, ram, storage) =>
  [
    ...new Set(
      getVariants(product)
        .filter((v) => (!ram || v.ram === ram) && (!storage || v.storage === storage))
        .map((v) => v.color),
    ),
  ]

export const findVariant = (product, { ram, storage, color } = {}) =>
  getVariants(product).find(
    (v) =>
      (!ram || v.ram === ram) &&
      (!storage || v.storage === storage) &&
      (!color || v.color === color),
  ) ?? null

export const getVariantById = (product, variantId) =>
  getVariants(product).find((v) => v.id === variantId) ?? null

/**
 * Catalog entries drive the product grid. Variants flagged `showIndividually`
 * appear as their own card that links to the product with `?variant=` set,
 * matching PRD §7.3 Method B.
 */
export function buildCatalogueEntries({ query = '', brandIds = [], categoryId = '', availability = '', ram = '', storage = '' } = {}) {
  const needle = query.trim().toLowerCase()

  return activeProducts
    .filter((p) => {
      if (brandIds.length && !brandIds.includes(p.brandId)) return false
      if (categoryId && p.categoryId !== categoryId) return false
      if (ram && !getVariants(p).some((v) => v.ram === ram)) return false
      if (storage && !getVariants(p).some((v) => v.storage === storage)) return false
      if (availability) {
        const matches = getVariants(p).some((v) => v.availability === availability)
        if (!matches) return false
      }
      if (!needle) return true
      const brand = getBrand(p.brandId)
      const category = getCategory(p.categoryId)
      const haystack = [
        p.name,
        p.description,
        brand?.name,
        category?.name,
        p.sku,
        ...(p.highlights ?? []),
        ...getVariants(p).map((v) => `${v.ram} ${v.storage} ${v.color}`),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })
    .flatMap((p) => {
      const entries = [{ key: p.id, product: p, variant: null }]
      getVariants(p)
        .filter((v) => v.showIndividually)
        .forEach((v) => entries.push({ key: `${p.id}-${v.id}`, product: p, variant: v }))
      return entries
    })
}

export function sortEntries(entries, sort) {
  const meta = (entry) => ({
    product: entry.product,
    availability: entry.variant?.availability ?? entry.product.variants[0]?.availability,
    createdAt: entry.product.createdAt,
  })
  const list = [...entries]
  switch (sort) {
    case 'name-asc':
      return list.sort((a, b) => a.product.name.localeCompare(b.product.name))
    case 'name-desc':
      return list.sort((a, b) => b.product.name.localeCompare(a.product.name))
    case 'featured':
      return list.sort(
        (a, b) =>
          Number(b.product.isFeatured) - Number(a.product.isFeatured) ||
          a.product.name.localeCompare(b.product.name),
      )
    case 'availability': {
      const rank = { in_stock: 0, limited_stock: 1, contact_store: 2, out_of_stock: 3 }
      return list.sort((a, b) => rank[meta(a).availability] - rank[meta(b).availability])
    }
    case 'newest':
    default:
      return list.sort(
        (a, b) => new Date(meta(b).createdAt) - new Date(meta(a).createdAt),
      )
  }
}
