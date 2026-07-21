export interface Product {
  id: number;
  slug: string;
  name: string;
  category: "Parfum" | "Buhur";
  price: number;
  image: string;
  description: string;
  topNotes?: string[];
  middleNotes?: string[];
  baseNotes?: string[];
  bestSeller: boolean;
}

export const products: Product[] = [
  // ==========================
  // PARFUM
  // ==========================

  {
    id: 1,
    slug: "black-oud",
    name: "Black Oud",
    category: "Parfum",
    price: 85000,
    image: "/products/placeholder.jpg",
    description:
      "Perpaduan aroma oud yang hangat dengan sentuhan rempah yang elegan.",
    topNotes: ["Bergamot", "Saffron"],
    middleNotes: ["Rose", "Jasmine"],
    baseNotes: ["Oud", "Amber", "Musk"],
    bestSeller: true,
  },

  {
    id: 2,
    slug: "floral-bloom",
    name: "Floral Bloom",
    category: "Parfum",
    price: 80000,
    image: "/products/placeholder.jpg",
    description:
      "Aroma bunga yang lembut dan feminin untuk aktivitas sehari-hari.",
    topNotes: ["Peach", "Orange"],
    middleNotes: ["Rose", "Lily"],
    baseNotes: ["White Musk", "Vanilla"],
    bestSeller: true,
  },

  {
    id: 3,
    slug: "ocean-breeze",
    name: "Ocean Breeze",
    category: "Parfum",
    price: 75000,
    image: "/products/placeholder.jpg",
    description:
      "Kesegaran laut yang memberikan kesan bersih dan energik.",
    topNotes: ["Lemon", "Mint"],
    middleNotes: ["Marine", "Lavender"],
    baseNotes: ["Cedarwood", "Musk"],
    bestSeller: false,
  },

  {
    id: 4,
    slug: "royal-musk",
    name: "Royal Musk",
    category: "Parfum",
    price: 90000,
    image: "/products/placeholder.jpg",
    description:
      "Aroma musk premium dengan karakter mewah dan tahan lama.",
    topNotes: ["Pear"],
    middleNotes: ["Jasmine"],
    baseNotes: ["White Musk", "Amber"],
    bestSeller: false,
  },

  {
    id: 5,
    slug: "golden-amber",
    name: "Golden Amber",
    category: "Parfum",
    price: 95000,
    image: "/products/placeholder.jpg",
    description:
      "Kehangatan amber yang elegan untuk acara formal.",
    topNotes: ["Mandarin"],
    middleNotes: ["Rose"],
    baseNotes: ["Amber", "Sandalwood"],
    bestSeller: true,
  },

  {
    id: 6,
    slug: "vanilla-dream",
    name: "Vanilla Dream",
    category: "Parfum",
    price: 78000,
    image: "/products/placeholder.jpg",
    description:
      "Perpaduan vanilla yang manis namun tidak berlebihan.",
    topNotes: ["Vanilla"],
    middleNotes: ["Tonka Bean"],
    baseNotes: ["Caramel", "Musk"],
    bestSeller: false,
  },

  {
    id: 7,
    slug: "midnight-rose",
    name: "Midnight Rose",
    category: "Parfum",
    price: 82000,
    image: "/products/placeholder.jpg",
    description:
      "Aroma mawar modern dengan sentuhan kayu yang elegan.",
    topNotes: ["Pink Pepper"],
    middleNotes: ["Rose"],
    baseNotes: ["Patchouli", "Musk"],
    bestSeller: false,
  },

  {
    id: 8,
    slug: "citrus-fresh",
    name: "Citrus Fresh",
    category: "Parfum",
    price: 70000,
    image: "/products/placeholder.jpg",
    description:
      "Parfum segar dengan nuansa citrus yang cocok untuk cuaca tropis.",
    topNotes: ["Orange", "Lemon"],
    middleNotes: ["Green Tea"],
    baseNotes: ["Vetiver"],
    bestSeller: false,
  },

  {
    id: 9,
    slug: "sweet-lavender",
    name: "Sweet Lavender",
    category: "Parfum",
    price: 76000,
    image: "/products/placeholder.jpg",
    description:
      "Lavender yang menenangkan untuk digunakan setiap hari.",
    topNotes: ["Lavender"],
    middleNotes: ["Violet"],
    baseNotes: ["White Musk"],
    bestSeller: false,
  },

  {
    id: 10,
    slug: "velvet-noir",
    name: "Velvet Noir",
    category: "Parfum",
    price: 98000,
    image: "/products/placeholder.jpg",
    description:
      "Parfum premium dengan aroma gelap yang elegan.",
    topNotes: ["Black Pepper"],
    middleNotes: ["Leather"],
    baseNotes: ["Oud", "Patchouli"],
    bestSeller: true,
  },

  // ==========================
  // BUHUR
  // ==========================

  {
    id: 11,
    slug: "buhur-oud-premium",
    name: "Buhur Oud Premium",
    category: "Buhur",
    price: 120000,
    image: "/products/placeholder.jpg",
    description:
      "Buhur premium dengan aroma oud khas Timur Tengah.",
    bestSeller: true,
  },

  {
    id: 12,
    slug: "buhur-amber",
    name: "Buhur Amber",
    category: "Buhur",
    price: 115000,
    image: "/products/placeholder.jpg",
    description:
      "Perpaduan amber dan kayu yang memberikan aroma hangat.",
    bestSeller: false,
  },

  {
    id: 13,
    slug: "buhur-sandalwood",
    name: "Buhur Sandalwood",
    category: "Buhur",
    price: 110000,
    image: "/products/placeholder.jpg",
    description:
      "Buhur dengan aroma kayu cendana yang menenangkan.",
    bestSeller: false,
  },

  {
    id: 14,
    slug: "buhur-royal",
    name: "Buhur Royal",
    category: "Buhur",
    price: 130000,
    image: "/products/placeholder.jpg",
    description:
      "Aroma mewah untuk ruangan dan momen spesial.",
    bestSeller: true,
  },

  {
    id: 15,
    slug: "buhur-arabian-night",
    name: "Buhur Arabian Night",
    category: "Buhur",
    price: 125000,
    image: "/products/placeholder.jpg",
    description:
      "Aroma khas Arab yang kuat, elegan, dan tahan lama.",
    bestSeller: false,
  },
];