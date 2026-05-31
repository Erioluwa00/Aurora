export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  material: string;
  stone: string;
  weight: string;
  dimensions: string;
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  stock: number;
  threeModelType?: string;
  threeModelConfig?: {
    metalColor: string;
    stoneColor: string;
    scale: number;
  };
}

export const MOCK_PRODUCTS: Product[] = [
  {
    _id: "prod_1",
    name: "The Aurora Halo Ring",
    slug: "aurora-halo-ring",
    description: "An signature creation of the Maison. A flawless 2-carat round brilliant solitaire diamond sits center stage, encircled by micro-pavé diamonds set in a pristine 18k white gold band. A statement of pure luxury and eternal promise.",
    price: 1250000,
    category: "rings",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
    ],
    material: "18k White Gold / Platinum",
    stone: "2.0ct VVS1 Round Brilliant Diamond",
    weight: "4.8g",
    dimensions: "Band Width: 1.8mm",
    featured: true,
    newArrival: true,
    bestSeller: false,
    stock: 5,
    threeModelType: "ring",
    threeModelConfig: {
      metalColor: "#E5E4E2", // Platinum/Silver
      stoneColor: "#E0F7FA", // Diamond ice blue
      scale: 1,
    }
  },
  {
    _id: "prod_2",
    name: "Maison Cascade Earrings",
    slug: "maison-cascade-earrings",
    description: "Reminiscent of flowing water under moonlight, these chandelier earrings feature cascading drops of emerald and pear-cut diamonds. Exquisitely balanced to capture light with every micro-movement.",
    price: 2400000,
    category: "earrings",
    images: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600"
    ],
    material: "18k Yellow Gold",
    stone: "4.5ct Pear Emerald & Marquise Diamonds",
    weight: "8.2g",
    dimensions: "Length: 45mm",
    featured: true,
    newArrival: false,
    bestSeller: true,
    stock: 3,
    threeModelType: "earring",
    threeModelConfig: {
      metalColor: "#D4AF37", // Gold
      stoneColor: "#1B5E20", // Emerald Green
      scale: 0.9,
    }
  },
  {
    _id: "prod_3",
    name: "Celestial Solstice Pendant",
    slug: "celestial-solstice-pendant",
    description: "Inspired by ancient stellar maps, this pendant features a radiant starburst design. Crafted in hand-carved 18k gold with a deep sapphire blue stone at the core, bordered by pavé-set starlight diamonds.",
    price: 950000,
    category: "necklaces",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=600"
    ],
    material: "18k Yellow Gold",
    stone: "1.2ct Oval Royal Blue Sapphire",
    weight: "6.5g",
    dimensions: "Chain Length: 45cm",
    featured: false,
    newArrival: true,
    bestSeller: true,
    stock: 7,
    threeModelType: "necklace",
    threeModelConfig: {
      metalColor: "#D4AF37", // Gold
      stoneColor: "#0D47A1", // Sapphire Blue
      scale: 1,
    }
  },
  {
    _id: "prod_4",
    name: "Eternal Serpent Bangle",
    slug: "eternal-serpent-bangle",
    description: "An avant-garde piece capturing fluid beauty and power. This 18k rose gold bangle wraps smoothly around the wrist, featuring intricate serpent scale engravings and brilliant ruby gems for the eyes.",
    price: 1850000,
    category: "bracelets",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=600"
    ],
    material: "18k Rose Gold",
    stone: "0.2ct Round Cut Rubies",
    weight: "14.3g",
    dimensions: "Diameter: 60mm",
    featured: true,
    newArrival: false,
    bestSeller: true,
    stock: 4,
    threeModelType: "ring", // Falls back to ring rotation style
    threeModelConfig: {
      metalColor: "#C5908E", // Rose gold hex
      stoneColor: "#B71C1C", // Ruby Red
      scale: 1.1,
    }
  },
  {
    _id: "prod_5",
    name: "Maison Royal Emerald Set",
    slug: "maison-royal-set",
    description: "The crown jewel of our collection. A matching suite consisting of a masterfully hand-woven collar necklace, dropdown earrings, and a cluster ring. Adorned with matching Colombian emeralds and fine halo diamonds.",
    price: 5600000,
    category: "sets",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
    ],
    material: "Platinum / 18k Yellow Gold detailing",
    stone: "12.0ct Matching Colombian Emeralds & Diamonds",
    weight: "32.4g (Suite)",
    dimensions: "Standard Suite Sizes",
    featured: true,
    newArrival: true,
    bestSeller: true,
    stock: 2,
    threeModelType: "necklace",
    threeModelConfig: {
      metalColor: "#D4AF37", // Gold mix
      stoneColor: "#2e7d32", // Green emerald
      scale: 0.9,
    }
  }
];
