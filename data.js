/**
 * ==========================================================================
 * SAGAR FOOTWEAR & LUGGAGES — Editable Store Data & Sample Catalogue
 * --------------------------------------------------------------------------
 * HOW TO UPDATE LATER:
 * 1. Replace placeholder phone, WhatsApp number, opening hours, and Instagram
 *    URL inside `STORE_CONFIG`.
 * 2. Update each item in `PRODUCTS` with real shop inventory, prices (INR),
 *    available sizes, colours, and image paths under ``.
 * 3. No backend is required — this file drives the entire frontend demo.
 * ==========================================================================
 */

const STORE_CONFIG = {
  name: 'SAGAR FOOTWEAR & LUGGAGES',
  shortName: 'SAGAR',
  location: 'Jawahar Bazaar, Karur, Tamil Nadu, India',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jawahar+Bazaar,+Karur,+Tamil+Nadu,+India',
  phoneDisplay: '+91 XXXXX XXXXX',
  // Enter country code + number with digits only when ready (e.g. '919876543210')
  whatsappNumber: '',
  hoursDisplay: 'Update store opening hours in data.js',
  instagramUrl: '',
  isDemoCatalogue: true
};

/**
 * Clean minimal studio vector visuals used as editable placeholders
 * for categories/items where store photographs have not yet been supplied.
 * Replace `vectorType` with `image: 'your-photo.jpg'` anytime.
 */
const STUDIO_VECTORS = {
  luggage: `
    <div class="studio-vector-wrap">
      <svg viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hard-shell cabin trolley luggage placeholder illustration">
        <ellipse cx="130" cy="214" rx="58" ry="9" fill="rgba(23,23,23,0.12)"/>
        <!-- Telescoping Handle -->
        <rect x="108" y="20" width="6" height="44" rx="2" fill="#343434"/>
        <rect x="146" y="20" width="6" height="44" rx="2" fill="#343434"/>
        <rect x="102" y="16" width="56" height="10" rx="5" fill="#C6A15B"/>
        <!-- Body -->
        <rect x="74" y="58" width="112" height="142" rx="16" fill="#232220"/>
        <rect x="78" y="62" width="104" height="134" rx="13" fill="#2E2D2A" stroke="rgba(198,161,91,0.35)" stroke-width="1"/>
        <!-- Ribbed Shell Lines -->
        <line x1="98" y1="74" x2="98" y2="184" stroke="rgba(255,255,255,0.09)" stroke-width="3" stroke-linecap="round"/>
        <line x1="114" y1="70" x2="114" y2="188" stroke="rgba(255,255,255,0.09)" stroke-width="3" stroke-linecap="round"/>
        <line x1="130" y1="68" x2="130" y2="190" stroke="rgba(255,255,255,0.12)" stroke-width="3" stroke-linecap="round"/>
        <line x1="146" y1="70" x2="146" y2="188" stroke="rgba(255,255,255,0.09)" stroke-width="3" stroke-linecap="round"/>
        <line x1="162" y1="74" x2="162" y2="184" stroke="rgba(255,255,255,0.09)" stroke-width="3" stroke-linecap="round"/>
        <!-- Side Accent & Badge -->
        <rect x="115" y="92" width="30" height="8" rx="2" fill="#C6A15B"/>
        <rect x="184" y="108" width="6" height="32" rx="3" fill="#171717"/>
        <!-- Spinner Wheels -->
        <circle cx="92" cy="204" r="9" fill="#171717"/>
        <circle cx="92" cy="204" r="3.5" fill="#C6A15B"/>
        <circle cx="168" cy="204" r="9" fill="#171717"/>
        <circle cx="168" cy="204" r="3.5" fill="#C6A15B"/>
      </svg>
      <span class="vector-caption">Sample Preview</span>
    </div>`,

  duffel: `
    <div class="studio-vector-wrap">
      <svg viewBox="0 0 280 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Travel duffel weekender bag placeholder illustration">
        <ellipse cx="140" cy="184" rx="92" ry="10" fill="rgba(23,23,23,0.12)"/>
        <!-- Handles -->
        <path d="M104 96 C104 42, 176 42, 176 96" stroke="#8C5A32" stroke-width="8" fill="none" stroke-linecap="round"/>
        <path d="M112 96 C112 52, 168 52, 168 96" stroke="#A66D3F" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- Bag Body -->
        <rect x="34" y="92" width="212" height="84" rx="28" fill="#2E2D2A"/>
        <path d="M58 92 H222 C236 92 246 102 246 116 V134 H34 V116 C34 102 44 92 58 92Z" fill="#3A3834"/>
        <!-- Leather Straps -->
        <rect x="92" y="92" width="12" height="84" fill="#8C5A32"/>
        <rect x="176" y="92" width="12" height="84" fill="#8C5A32"/>
        <!-- Gold Zip & Buckles -->
        <line x1="60" y1="100" x2="220" y2="100" stroke="#C6A15B" stroke-width="2.5" stroke-dasharray="4 3"/>
        <rect x="89" y="132" width="18" height="10" rx="2" fill="#C6A15B"/>
        <rect x="173" y="132" width="18" height="10" rx="2" fill="#C6A15B"/>
        <circle cx="140" cy="134" r="7" fill="#C6A15B"/>
      </svg>
      <span class="vector-caption">Sample Preview</span>
    </div>`,

  kids: `
    <div class="studio-vector-wrap">
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kids everyday sneaker placeholder illustration">
        <ellipse cx="140" cy="166" rx="88" ry="10" fill="rgba(23,23,23,0.12)"/>
        <!-- Midsole -->
        <path d="M48 134 C50 148, 72 154, 140 154 C208 154, 232 146, 234 128 L224 118 L52 122 Z" fill="#F2EFE8" stroke="#D5CFC3" stroke-width="2"/>
        <!-- Upper -->
        <path d="M52 122 C56 96, 82 88, 114 82 L148 56 C158 50, 174 52, 182 64 L220 96 C228 104, 230 116, 224 118 Z" fill="#2A3B4F"/>
        <!-- Accent Panel -->
        <path d="M126 120 L166 78 C172 72, 180 74, 184 82 L198 118 Z" fill="#C6A15B" opacity="0.9"/>
        <!-- Velcro Straps -->
        <rect x="112" y="78" width="44" height="10" rx="5" transform="rotate(-14 112 78)" fill="#F7F5F0"/>
        <rect x="102" y="96" width="44" height="10" rx="5" transform="rotate(-14 102 96)" fill="#F7F5F0"/>
      </svg>
      <span class="vector-caption">Sample Preview</span>
    </div>`,

  sandal: `
    <div class="studio-vector-wrap">
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leather comfort sandal placeholder illustration">
        <ellipse cx="140" cy="160" rx="92" ry="9" fill="rgba(23,23,23,0.12)"/>
        <!-- Outsole & Footbed -->
        <path d="M40 132 C42 144, 72 150, 140 150 C208 150, 238 144, 240 130 L236 118 C206 128, 74 128, 44 118 Z" fill="#3B2B22"/>
        <path d="M44 118 C74 128, 206 128, 236 118 L234 110 C202 120, 78 120, 46 110 Z" fill="#B58E63"/>
        <!-- Criss-cross Straps -->
        <path d="M78 118 C92 78, 128 74, 152 120" stroke="#4D3324" stroke-width="22" stroke-linecap="round" fill="none"/>
        <path d="M128 120 C148 76, 184 76, 206 116" stroke="#62422E" stroke-width="22" stroke-linecap="round" fill="none"/>
        <!-- Buckle Accent -->
        <rect x="172" y="88" width="14" height="10" rx="2" fill="#C6A15B"/>
      </svg>
      <span class="vector-caption">Sample Preview</span>
    </div>`
};

/**
 * 7 Shop by Category cards
 */
const CATEGORIES = [
  {
    id: 'men',
    title: "Men's Footwear",
    description: 'Clean formal oxfords, suede loafers, and everyday sneakers designed for smart daily wear.',
    image: 'mens-formal.jpg',
    alt: "Men's polished black leather oxford shoe",
    wide: true
  },
  {
    id: 'women',
    title: "Women's Footwear",
    description: 'Graceful heels, everyday silhouettes, and refined neutral tones for every occasion.',
    image: 'womens-heel.jpg',
    alt: "Women's champagne ivory block-heel sandal",
    wide: false
  },
  {
    id: 'kids',
    title: 'Kids Footwear',
    description: 'Supportive, easy-to-wear everyday pairs made for active school and play days.',
    vectorType: 'kids',
    wide: false
  },
  {
    id: 'sports',
    title: 'Sports Shoes',
    description: 'Breathable knit runners and cushioned lace-ups built for walking, fitness, and motion.',
    image: 'sports-black.jpg',
    alt: 'Matte black breathable knit sports running shoe',
    wide: false
  },
  {
    id: 'casual',
    title: 'Casual Shoes',
    description: 'Relaxed suede and canvas sneakers that pair effortlessly with weekend outfits.',
    image: 'casual-grey.jpg',
    alt: 'Slate grey suede and ivory casual sneaker',
    wide: false
  },
  {
    id: 'sandals',
    title: 'Sandals & Slippers',
    description: 'Comfortable daily leather sandals and open footwear suited to Karur weather.',
    vectorType: 'sandal',
    wide: false
  },
  {
    id: 'luggage',
    title: 'Luggage & Travel Bags',
    description: 'Cabin spinner trolleys, travel duffels, and everyday carry essentials under one roof.',
    vectorType: 'luggage',
    wide: false
  }
];

/**
 * Structured Editable Product Catalogue (Sample Placeholders)
 * `showcase: true` marks items featured in the Aero-Drift hero selector.
 */
const PRODUCTS = [
  {
    id: 'sgr-01',
    code: '01',
    name: 'Classic Sports Sneakers',
    backdropWord: 'CLASSIC',
    category: 'men',
    tags: ['men', 'sports', 'casual'],
    categoryLabel: "Men's Footwear",
    price: 1999,
    featured: true,
    isNew: true,
    showcase: true,
    themeBg: '#f3efe7',
    image: 'hero-sneaker.jpg',
    alt: 'Classic white and light grey leather sports sneakers',
    description: 'Clean everyday sneaker crafted with smooth leather-look panels and soft suede overlays for balanced comfort and versatility.',
    colours: [
      { name: 'Ivory White', hex: '#EDEAE2', filter: 'none' },
      { name: 'Slate Grey', hex: '#8A8D8F', filter: 'saturate(0.35) brightness(0.95) contrast(1.06)' },
      { name: 'Deep Black', hex: '#1F1F1F', filter: 'grayscale(1) brightness(0.76) contrast(1.22)' }
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
  },
  {
    id: 'sgr-02',
    code: '02',
    name: 'Obsidian Knit Runners',
    backdropWord: 'RUNNER',
    category: 'sports',
    tags: ['men', 'sports'],
    categoryLabel: 'Sports Shoes',
    price: 2299,
    featured: true,
    isNew: true,
    showcase: true,
    themeBg: '#eae8e4',
    image: 'sports-black.jpg',
    alt: 'Matte black knit running shoe with subtle gold heel detail',
    description: 'Breathable engineered mesh runner with a sculpted matte sole and subtle muted-gold heel accent for daily walks and workouts.',
    colours: [
      { name: 'Matte Black', hex: '#1C1C1C', filter: 'none' },
      { name: 'Charcoal Ash', hex: '#4B4B4D', filter: 'brightness(1.18) contrast(0.92)' },
      { name: 'Warm Bronze', hex: '#6F5A45', filter: 'sepia(0.38) brightness(1.02)' }
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
  },
  {
    id: 'sgr-03',
    code: '03',
    name: 'Cognac Suede Loafers',
    backdropWord: 'LOAFER',
    category: 'men',
    tags: ['men', 'casual'],
    categoryLabel: "Men's Casual",
    price: 2499,
    featured: true,
    isNew: false,
    showcase: true,
    themeBg: '#f4ece3',
    image: 'mens-loafer.jpg',
    alt: "Men's warm cognac tan suede penny loafer",
    description: 'Refined slip-on penny loafer in warm cognac suede tones with a stitched dark espresso sole suited for smart-casual occasions.',
    colours: [
      { name: 'Cognac Tan', hex: '#9E6A3F', filter: 'none' },
      { name: 'Espresso', hex: '#3D2B22', filter: 'brightness(0.7) contrast(1.2)' },
      { name: 'Sandstone', hex: '#C2A88B', filter: 'brightness(1.16) saturate(0.62)' }
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
  },
  {
    id: 'sgr-04',
    code: '04',
    name: 'Ivory Block-Heel Sandals',
    backdropWord: 'GRACE',
    category: 'women',
    tags: ['women', 'sandals'],
    categoryLabel: "Women's Footwear",
    price: 1699,
    featured: true,
    isNew: true,
    showcase: true,
    themeBg: '#f6f1eb',
    image: 'womens-heel.jpg',
    alt: "Women's minimalist champagne ivory block-heel sandal",
    description: 'Timeless minimalist ankle-strap sandal featuring a supportive block heel and brushed gold buckle for festive and evening wear.',
    colours: [
      { name: 'Champagne Ivory', hex: '#E3D7C7', filter: 'none' },
      { name: 'Soft Taupe', hex: '#B4A18E', filter: 'brightness(0.9) saturate(1.15)' },
      { name: 'Classic Noir', hex: '#232323', filter: 'grayscale(1) brightness(0.6) contrast(1.3)' }
    ],
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8']
  },
  {
    id: 'sgr-05',
    code: '05',
    name: 'Slate Everyday Sneakers',
    backdropWord: 'DRIFT',
    category: 'casual',
    tags: ['men', 'women', 'casual'],
    categoryLabel: 'Casual Shoes',
    price: 1799,
    featured: true,
    isNew: true,
    showcase: true,
    themeBg: '#eef0ef',
    image: 'casual-grey.jpg',
    alt: 'Slate grey suede and warm white canvas casual sneaker',
    description: 'Low-profile lifestyle sneaker blending soft slate grey panels with breathable canvas and a warm cream gum outsole.',
    colours: [
      { name: 'Slate Grey', hex: '#8F9396', filter: 'none' },
      { name: 'Warm Stone', hex: '#C7BFB1', filter: 'sepia(0.28) brightness(1.04)' },
      { name: 'Graphite', hex: '#3C3F42', filter: 'grayscale(1) brightness(0.76) contrast(1.2)' }
    ],
    sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
  },
  {
    id: 'sgr-06',
    code: '06',
    name: 'Classic Oxford Dress Shoes',
    backdropWord: 'OXFORD',
    category: 'men',
    tags: ['men'],
    categoryLabel: "Men's Formal",
    price: 2799,
    featured: true,
    isNew: false,
    showcase: false,
    image: 'mens-formal.jpg',
    alt: "Classic polished black leather men's oxford dress shoe",
    description: 'Polished cap-toe lace-up oxford tailored for office routines, weddings, and formal family gatherings.',
    colours: [
      { name: 'Obsidian Black', hex: '#141414', filter: 'none' },
      { name: 'Dark Chestnut', hex: '#4B2E22', filter: 'sepia(0.55) brightness(1.08)' }
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
  },
  {
    id: 'sgr-07',
    code: '07',
    name: 'Cabin Hard-Shell Spinner',
    backdropWord: 'VOYAGE',
    category: 'luggage',
    tags: ['luggage'],
    categoryLabel: 'Luggage & Travel Bags',
    price: 3999,
    featured: true,
    isNew: true,
    showcase: false,
    vectorType: 'luggage',
    description: 'Ribbed matte cabin trolley sample featuring smooth spinner wheels and telescoping handle for short trips and family travel.',
    colours: [
      { name: 'Matte Charcoal', hex: '#2B2A28', filter: 'none' },
      { name: 'Muted Gold', hex: '#C6A15B', filter: 'none' },
      { name: 'Slate Navy', hex: '#2B3A4A', filter: 'none' }
    ],
    sizes: ['Cabin 20"', 'Medium 24"', 'Large 28"']
  },
  {
    id: 'sgr-08',
    code: '08',
    name: 'Canvas Weekender Duffel',
    backdropWord: 'WEEKEND',
    category: 'luggage',
    tags: ['luggage'],
    categoryLabel: 'Travel Bags',
    price: 2199,
    featured: false,
    isNew: false,
    showcase: false,
    vectorType: 'duffel',
    description: 'Spacious weekender travel bag placeholder with contrasting tan straps and easy-access compartments for quick getaways.',
    colours: [
      { name: 'Charcoal & Tan', hex: '#3A3834', filter: 'none' },
      { name: 'Espresso', hex: '#4D3324', filter: 'none' }
    ],
    sizes: ['Standard Carry-On']
  },
  {
    id: 'sgr-09',
    code: '09',
    name: 'Junior Strap Sneakers',
    backdropWord: 'JUNIOR',
    category: 'kids',
    tags: ['kids', 'sports', 'casual'],
    categoryLabel: 'Kids Footwear',
    price: 1199,
    featured: false,
    isNew: true,
    showcase: false,
    vectorType: 'kids',
    description: 'Easy hook-and-loop fastening everyday sneakers for kids designed for comfort, grip, and quick mornings.',
    colours: [
      { name: 'Navy & Ivory', hex: '#2A3B4F', filter: 'none' },
      { name: 'Charcoal & Gold', hex: '#3C3F42', filter: 'none' }
    ],
    sizes: ['UK 10C', 'UK 11C', 'UK 12C', 'UK 13C', 'UK 1', 'UK 2']
  },
  {
    id: 'sgr-10',
    code: '10',
    name: 'Everyday Comfort Sandals',
    backdropWord: 'SANDAL',
    category: 'sandals',
    tags: ['men', 'sandals'],
    categoryLabel: 'Sandals & Slippers',
    price: 1299,
    featured: false,
    isNew: false,
    showcase: false,
    vectorType: 'sandal',
    description: 'Wide-strap contoured daily sandals built for relaxed everyday walking and warm Tamil Nadu days.',
    colours: [
      { name: 'Espresso Brown', hex: '#4D3324', filter: 'none' },
      { name: 'Jet Black', hex: '#1E1E1E', filter: 'none' }
    ],
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
  },
  {
    id: 'sgr-11',
    code: '11',
    name: 'Women’s Minimalist Court Sneaker',
    backdropWord: 'COURT',
    category: 'women',
    tags: ['women', 'casual'],
    categoryLabel: "Women's Casual",
    price: 1849,
    featured: false,
    isNew: true,
    showcase: false,
    image: 'hero-sneaker.jpg',
    alt: "Women's clean ivory minimalist court sneaker",
    description: 'Soft ivory leather-inspired court sneaker offering a clean profile for college, travel, and everyday styling.',
    colours: [
      { name: 'Warm Ivory', hex: '#EEEBE3', filter: 'none' },
      { name: 'Soft Pearl', hex: '#D8D4CC', filter: 'brightness(1.03) saturate(0.4)' }
    ],
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8']
  },
  {
    id: 'sgr-12',
    code: '12',
    name: 'Active Walking Shoes',
    backdropWord: 'STRIDE',
    category: 'sports',
    tags: ['sports', 'women', 'men'],
    categoryLabel: 'Sports Shoes',
    price: 1899,
    featured: false,
    isNew: false,
    showcase: false,
    image: 'sports-black.jpg',
    alt: 'Lightweight dark mesh active walking shoe',
    description: 'Lightweight cushioned walking pair suited for morning walks, long errands, and comfortable travel days.',
    colours: [
      { name: 'Obsidian', hex: '#1F1F1F', filter: 'none' },
      { name: 'Graphite', hex: '#555557', filter: 'brightness(1.2) contrast(0.9)' }
    ],
    sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
  }
];
