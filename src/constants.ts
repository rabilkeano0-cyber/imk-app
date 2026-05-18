import { Meal, Ingredient } from './types';

export const LOCATIONS = [
  'Sudirman, Jakarta Pusat',
  'Kemang, Jakarta Selatan',
  'Kelapa Gading, Jakarta Utara',
  'Margonda, Depok',
  'BSD City, Tangerang',
  'Malioboro, Yogyakarta',
  'Braga, Bandung',
  'Kuta, Bali',
  'Pemuda, Semarang',
  'Ijen, Malang'
];

export const PAYMENT_METHODS = [
  'COD (Bayar di Tempat)',
  'QRIS',
  'Transfer Bank (BCA, Mandiri, BNI, BRI)',
  'GoPay',
  'OVO',
  'Dana',
  'ShopeePay'
];

const mealData: any[] = [
    { 
        name: "Sushi Roll Salmon & Avocado (Jepang)", 
        price: 45000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500",
        desc: "GULUNGAN NASI JEPANG DENGAN POTONGAN SALMON SEGAR, ALPUKAT, DAN TABURAN WIJEN."
    },
    { 
        name: "Margherita Pizza Authentica (Italia)", 
        price: 65000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500",
        desc: "PIZZA KLASIK ITALIA DENGAN SAUS TOMAT, KEJU MOZZARELLA LELEH, DAN DAUN BASIL SEGAR."
    },
    { 
        name: "Beef Taco Supreme (Meksiko)", 
        price: 35000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500",
        desc: "KULIT TACO RENYAH BERISI DAGING SAPI CINCANG BERBUMBU, SELADA, TOMAT, DAN SAUS KEJU."
    },
    { 
        name: "Tom Yum Goong Seafood (Thailand)", 
        price: 55000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1548943487-a2e4142f9b17?w=500",
        desc: "SUP KUAH ASAM PEDAS KHAS THAILAND DENGAN ISIAN UDANG, CUMI, DAN JAMUR KANCING SEGAR."
    },
    { 
        name: "Bibimbap Beef Bulgogi (Korea Selatan)", 
        price: 50000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1553163147-622ab57ecd16?w=500",
        desc: "NASI CAMPUR KOREA DENGAN DAGING SAPI BULGOGI MANIS, SAYURAN REBUS, TELUR, DAN SAUS GOCHUJANG."
    },
    { 
        name: "Chicken Tikka Masala (India)", 
        price: 48000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1565557613262-ba45318baad2?w=500",
        desc: "POTONGAN AYAM PANGGANG DALAM KUAH KARI KENTAL ASLI INDIA DENGAN CITARASA REMPAH KUAT."
    },
    { 
        name: "Croissant Sandwich Smoked Beef (Prancis)", 
        price: 40000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500",
        desc: "ROTI CROISSANT RENYAH BERISI IRISAN DAGING SAPI ASAP, KEJU SLICE LUBER, DAN SAYURAN."
    },
    { 
        name: "Classic Fish and Chips (Inggris)", 
        price: 45000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?w=500",
        desc: "IKAN DORY GORENG TEPUNG SUPER RENYAH DISAJIKAN DENGAN KENTANG GORENG DAN SAUS TARTAR."
    },
    { 
        name: "Peking Duck Roast (Tiongkok)", 
        price: 85000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500",
        desc: "BEBEK PANGGANG KHAS BEIJING DENGAN KULIT MERAH RENYAH, DAGING EMPUK, DAN SAUS HOISIN."
    },
    { 
        name: "Dim Sum Hakau Udang (Hong Kong)", 
        price: 28000, 
        cat: "Semua", 
        img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500",
        desc: "KULIT KUKUS TIPIS TEMBUS PANDANG DENGAN ISIAN UDANG SEGAR PENUH YANG SANGAT KENYAL."
    }
];

export const MOCK_MEALS: Meal[] = mealData.map((meal, idx) => ({
    id: `m${idx + 1}`,
    name: meal.name,
    desc: meal.desc,
    price: meal.price,
    distance: Number((Math.random() * 5 + 0.5).toFixed(1)),
    img: meal.img,
    category: meal.cat
}));

export const INGREDIENTS: { bases: Ingredient[], proteins: Ingredient[], veggies: Ingredient[] } = {
    bases: [
        { id: 'b1', name: 'Nasi Merah Organik', price: 10000, cal: 110 },
        { id: 'b2', name: 'Nasi Kuning Rendah Kalori', price: 15000, cal: 120 },
        { id: 'b3', name: 'Salad Sayur Campur', price: 12000, cal: 30 }
    ],
    proteins: [
        { id: 'p1', name: 'Dada Ayam Panggang', price: 20000, cal: 165 },
        { id: 'p2', name: 'Ikan Bakar Rica', price: 30000, cal: 208 },
        { id: 'p3', name: 'Tahu & Tempe Bacem', price: 12000, cal: 76 }
    ],
    veggies: [
        { id: 'v1', name: 'Urap Sayuran', price: 6000, cal: 35 },
        { id: 'v2', name: 'Tumis Kangkung', price: 8000, cal: 40 },
        { id: 'v3', name: 'Sayur Nangka', price: 8000, cal: 90 },
        { id: 'v4', name: 'Sambal Goreng Kentang', price: 10000, cal: 160 }
    ]
};
