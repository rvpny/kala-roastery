export const BREW_METHODS = [
  {
    id: 'v60',
    name: 'V60 Pour Over',
    ratio: '1 : 15',
    dose: '15g kopi',
    water: '225ml air (92°C)',
    time: '02:45 menit',
    character: 'Bersih, floral, keasaman cerah',
  },
  {
    id: 'aeropress',
    name: 'AeroPress',
    ratio: '1 : 13',
    dose: '16g kopi',
    water: '210ml air (89°C)',
    time: '01:50 menit',
    character: 'Bulat, manis karamel, body sedang',
  },
  {
    id: 'kalita',
    name: 'Kalita Wave',
    ratio: '1 : 16',
    dose: '18g kopi',
    water: '288ml air (93°C)',
    time: '03:10 menit',
    character: 'Seimbang, manis gula aren, lembut',
  },
];

export const ORIGIN_BEANS = [
  {
    id: 'gayo',
    region: 'Sumatra',
    name: 'Aceh Gayo Pantan Musara',
    process: 'Anaerobic Natural',
    altitude: '1.600 mdpl',
    roast: 'Light - Medium',
    notes: ['Blackberry Jam', 'Dark Cacao', 'Red Winey'],
    acidity: 82,
    body: 76,
    sweetness: 90,
    story:
      'Fermentasi anaerob 72 jam menghasilkan aroma buah beri hitam yang pekat dengan akhir rasa cokelat pahit-manis yang panjang.',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'flores',
    region: 'Nusa Tenggara',
    name: 'Flores Manggarai Colol',
    process: 'Full Washed',
    altitude: '1.450 mdpl',
    roast: 'Light Roast',
    notes: ['Bergamot Tea', 'Caramel', 'Toasted Almond'],
    acidity: 88,
    body: 64,
    sweetness: 84,
    story:
      'Biji arabika vulkanik dari lereng Manggarai. Bersih, cerah seperti teh jeruk bergamot, cocok untuk seduhan manual harian.',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'toraja',
    region: 'Sulawesi',
    name: 'Toraja Sapan Minanga',
    process: 'Black Honey',
    altitude: '1.700 mdpl',
    roast: 'Medium Roast',
    notes: ['Brown Sugar', 'Ripe Plum', 'Warm Spice'],
    acidity: 68,
    body: 92,
    sweetness: 88,
    story:
      'Pengeringan lambat dengan lapisan mucilage utuh memberi bobot tekstur tebal, rasa gula aren hangat, dan rempah lembut.',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  },
];

export const MENU_GROUPS = [
  {
    id: 'espresso',
    title: 'Espresso & Milk Bar',
    subtitle: 'Menggunakan Senja House Blend & pilihan susu segar',
    items: [
      {
        name: 'Kala Cortado',
        basePrice: 37000,
        usesMilk: true,
        note: 'Double ristretto dengan microfoam tipis',
        badge: 'Signature',
      },
      {
        name: 'Iced Dirty Espresso',
        basePrice: 40000,
        usesMilk: true,
        note: 'Susu dingin kental disiram espresso panas tanpa es',
        badge: 'Best Seller',
      },
      {
        name: 'Long Black Nusantara',
        basePrice: 36000,
        usesMilk: false,
        note: 'Ekstraksi ganda 88°C dengan crema halus (tanpa susu)',
        badge: 'Black',
      },
      {
        name: 'Aren Velvet Latte',
        basePrice: 35000,
        usesMilk: true,
        note: 'Gula aren organik Garut & espresso medium roast',
        badge: 'Local Sweet',
      },
    ],
  },
  {
    id: 'filter',
    title: 'Manual Brew & Tea',
    subtitle: 'Diseduh langsung per cangkir di meja Slow Bar',
    items: [
      {
        name: 'V60 Single Origin',
        basePrice: 44000,
        hasTemp: true,
        note: 'Pilih biji Aceh Gayo, Flores Colol, atau Toraja',
        badge: '92°C',
      },
      {
        name: 'Kala Cascara Tonic',
        basePrice: 44000,
        hasTemp: false,
        note: 'Infusi kulit ceri kopi kering, tonik & jeruk nipis bakar',
        badge: 'Sparkling',
      },
      {
        name: 'Uji Ceremonial Matcha',
        basePrice: 49000,
        hasTemp: true,
        note: 'Matcha panen pertama dikocok manual dengan chasen bambu',
        badge: 'Non-Coffee',
      },
      {
        name: 'Cold Brew 18-Hour Bottle',
        basePrice: 48000,
        hasTemp: false,
        note: 'Ekstraksi dingin lambat dengan rasa cokelat & beri',
        badge: '250ml',
      },
    ],
  },
];

export const ROAST_SCHEDULE = [
  { day: 'Selasa', time: '09:00 WIB', batch: 'Filter & Single Origin' },
  { day: 'Kamis', time: '14:00 WIB', batch: 'Espresso House Blend' },
  { day: 'Sabtu', time: '10:00 WIB', batch: 'Public Cupping Session' },
];

export const CATALOG_PRODUCTS = [
  {
    id: 'p-gayo',
    name: 'Aceh Gayo Pantan Musara (250g)',
    category: 'Biji Sangrai',
    price: 118000,
    weightGrams: 300,
    stock: 24,
    badge: 'Single Origin',
    variants: ['Whole Bean', 'Giling V60 / Pour Over', 'Giling Espresso'],
    note: 'Anaerobic Natural • Blackberry Jam, Dark Cacao, Aftertaste Bersih.',
    image:
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p-flores',
    name: 'Flores Manggarai Colol (250g)',
    category: 'Biji Sangrai',
    price: 112000,
    weightGrams: 300,
    stock: 18,
    badge: 'Light Roast',
    variants: ['Whole Bean', 'Giling V60 / Pour Over', 'Giling Tubruk'],
    note: 'Full Washed • Bergamot Tea, Caramel, Toasted Almond.',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p-senja',
    name: 'Senja House Blend Espresso (500g)',
    category: 'Biji Sangrai',
    price: 165000,
    weightGrams: 550,
    stock: 30,
    badge: 'Best Seller',
    variants: ['Whole Bean', 'Giling Espresso Halus', 'Giling Moka Pot'],
    note: '70% Arabika Jawa & 30% Toraja • Crema Tebal untuk Susu & Hitam.',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p-coldbrew',
    name: 'Pack Cold Brew 18-Hour (3×250ml)',
    category: 'Siap Minum',
    price: 135000,
    weightGrams: 900,
    stock: 15,
    badge: 'Chilled Pack',
    variants: ['3× Black Cold Brew', 'Mix Black & Aren Velvet'],
    note: 'Botol kaca dingin siap minum, tahan 7 hari di kulkas.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p-cascara',
    name: 'Kala Cascara Sparkle Pack (4 Botol)',
    category: 'Siap Minum',
    price: 148000,
    weightGrams: 1100,
    stock: 12,
    badge: 'Seasonal',
    variants: ['4×250ml Original', '4×250ml Jeruk Nipis'],
    note: 'Infusi kulit ceri kopi kering dengan soda artisan segar.',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'p-v60kit',
    name: 'Kala V60 Starter Brew Kit',
    category: 'Alat Seduh',
    price: 345000,
    weightGrams: 1200,
    stock: 9,
    badge: 'Bundling',
    variants: ['Dripper Putih + 250g Gayo', 'Dripper Hitam + 250g Flores'],
    note: 'Dripper V60 keramik, 40 kertas filter, sendok takar & biji 250g.',
    image:
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80',
  },
];

export const SHIPPING_ZONES = [
  {
    id: 'jaksel',
    label: 'Jakarta Selatan & Pusat',
    courier: 'Kala Kurir Instan',
    baseRate: 12000,
    perKg: 4000,
    eta: '2–3 Jam Tiba',
  },
  {
    id: 'jabodetabek',
    label: 'Bodétabek (Sameday)',
    courier: 'GoSend / Paxel Sameday',
    baseRate: 18000,
    perKg: 6000,
    eta: 'Hari yang Sama',
  },
  {
    id: 'jawa',
    label: 'Pulau Jawa (Bandung, Jogja, Surabaya)',
    courier: 'JNE Reguler / J&T Express',
    baseRate: 22000,
    perKg: 10000,
    eta: '1–2 Hari Kerja',
  },
  {
    id: 'luarjawa',
    label: 'Luar Pulau Jawa',
    courier: 'SiCepat Best / Udara',
    baseRate: 36000,
    perKg: 18000,
    eta: '2–4 Hari Kerja',
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'KALA-2601',
    customer: 'Nadia Pramesti',
    phone: '0812-8890-1122',
    city: 'Jakarta Selatan & Pusat',
    address: 'Jl. Senopati No. 19, Kebayoran Baru',
    items: 'Aceh Gayo Pantan Musara (250g) (Whole Bean) x2',
    subtotal: 236000,
    shippingCost: 12000,
    total: 248000,
    paymentMethod: 'QRIS Instan',
    status: 'Sedang Disangrai',
    createdAt: 'Hari ini • 09:40 WIB',
  },
  {
    id: 'KALA-2602',
    customer: 'Dimas Aditya',
    phone: '0813-4421-9087',
    city: 'Pulau Jawa (Bandung, Jogja, Surabaya)',
    address: 'Jl. Dago Pakar Barat No. 8, Bandung',
    items: 'Kala V60 Starter Brew Kit (Dripper Hitam + 250g Flores) x1',
    subtotal: 345000,
    shippingCost: 32000,
    total: 377000,
    paymentMethod: 'VA BCA',
    status: 'Dikirim Kurir',
    createdAt: 'Kemarin • 16:15 WIB',
  },
];
