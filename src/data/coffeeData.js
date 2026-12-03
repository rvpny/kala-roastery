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
