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
      "https://img-edg.joomcdn.net/e995847c4a01196b8215c5e7e850041a47df80e1_1024_1024.jpeg",
      "https://i.pinimg.com/736x/39/45/e5/3945e5aca7703f94d326f5621dc62cde.jpg"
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
      metalColor: "#E5E4E2",
      stoneColor: "#E0F7FA",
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
      "https://i.ytimg.com/vi/nbTp2J6YJdQ/maxresdefault.jpg"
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
      metalColor: "#D4AF37",
      stoneColor: "#1B5E20",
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
      "https://img.ltwebstatic.com/images3_spmp/2024/03/21/bd/17109890788af1d31991455d2fb018b694140ad51a_thumbnail_900x.webp"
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
      metalColor: "#D4AF37",
      stoneColor: "#0D47A1",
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
      "https://i.pinimg.com/originals/db/cf/82/dbcf823bcbee2d3be16a676e763d92cf.jpg"
    ],
    material: "18k Rose Gold",
    stone: "0.2ct Round Cut Rubies",
    weight: "14.3g",
    dimensions: "Diameter: 60mm",
    featured: true,
    newArrival: false,
    bestSeller: true,
    stock: 4,
    threeModelType: "ring",
    threeModelConfig: {
      metalColor: "#C5908E",
      stoneColor: "#B71C1C",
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
      "https://img.joomcdn.net/bf2580aad0f8827a598b2e1fe8cb43b326465e5f_original.jpeg",
      "https://img-edg.joomcdn.net/673a2e96909b205359030613880b190e30099684_original.jpeg"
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
      metalColor: "#D4AF37",
      stoneColor: "#2e7d32",
      scale: 0.9,
    }
  },
  {
    _id: "prod_6",
    name: "Empress Emerald Solitaire",
    slug: "empress-emerald-solitaire",
    description: "A breathtaking ring centering a flawless Colombian emerald, prong-set in 18k yellow gold with taper-cut side diamonds.",
    price: 1450000,
    category: "rings",
    images: [
      "https://i.pinimg.com/736x/e9/64/37/e96437871e84aaef8c51c0c031061068.jpg",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
    ],
    material: "18k Yellow Gold",
    stone: "1.8ct Emerald & Diamonds",
    weight: "4.5g",
    dimensions: "Band Width: 2.0mm",
    featured: false,
    newArrival: true,
    bestSeller: false,
    stock: 8,
    threeModelType: "ring",
    threeModelConfig: {
      metalColor: "#D4AF37",
      stoneColor: "#2e7d32",
      scale: 1,
    }
  },
  {
    _id: "prod_7",
    name: "Oceanic Teardrop Drops",
    slug: "oceanic-teardrop-drops",
    description: "Elegant sapphire earrings sculpted in micro-polished platinum, dangling with absolute grace and reflecting light from every facet.",
    price: 1100000,
    category: "earrings",
    images: [
      "https://i.ytimg.com/vi/nbTp2J6YJdQ/maxresdefault.jpg",
      "https://ir.ozone.ru/s3/multimedia-1-x/7611338301.jpg"
    ],
    material: "Platinum",
    stone: "2.4ct Deep Sea Blue Sapphires",
    weight: "6.1g",
    dimensions: "Length: 30mm",
    featured: false,
    newArrival: false,
    bestSeller: true,
    stock: 6,
    threeModelType: "earring",
    threeModelConfig: {
      metalColor: "#E5E4E2",
      stoneColor: "#0D47A1",
      scale: 0.9,
    }
  },
  {
    _id: "prod_8",
    name: "Helios Diamond Band",
    slug: "helios-diamond-band",
    description: "An eternity ring encrusted with brilliant pavé cut starlight diamonds in a warm, textured rose-gold band.",
    price: 780000,
    category: "rings",
    images: [
      "https://img-edg.joomcdn.net/e995847c4a01196b8215c5e7e850041a47df80e1_1024_1024.jpeg",
      "https://i.pinimg.com/736x/39/45/e5/3945e5aca7703f94d326f5621dc62cde.jpg"
    ],
    material: "18k Rose Gold",
    stone: "0.8ct Round Brilliant Diamonds",
    weight: "3.9g",
    dimensions: "Band Width: 2.5mm",
    featured: false,
    newArrival: true,
    bestSeller: true,
    stock: 12,
    threeModelType: "ring",
    threeModelConfig: {
      metalColor: "#C5908E",
      stoneColor: "#E0F7FA",
      scale: 1,
    }
  },
  {
    _id: "prod_9",
    name: "L'Opera Pearl Choker",
    slug: "lopera-pearl-choker",
    description: "Selected south sea pearls strung on luxury silk thread, locked together by an 18k yellow gold crown set with diamonds.",
    price: 3100000,
    category: "necklaces",
    images: [
      "https://img.ltwebstatic.com/images3_spmp/2024/03/21/bd/17109890788af1d31991455d2fb018b694140ad51a_thumbnail_900x.webp",
      "https://img.joomcdn.net/e038308bc8245c066aff8809a841b00d95b5582d_original.jpeg"
    ],
    material: "18k Yellow Gold / Silk Thread",
    stone: "11mm South Sea Pearls & 0.4ct Accent Diamonds",
    weight: "22g",
    dimensions: "Length: 40cm",
    featured: true,
    newArrival: false,
    bestSeller: false,
    stock: 2,
    threeModelType: "necklace",
    threeModelConfig: {
      metalColor: "#D4AF37",
      stoneColor: "#FFF8E1",
      scale: 0.95,
    }
  },
  {
    _id: "prod_10",
    name: "Isla Gold Thread Bracelet",
    slug: "isla-gold-thread-bracelet",
    description: "A delicate, flexible gold wrap bracelet consisting of interwoven micro-coils that glisten with every slight gesture.",
    price: 850000,
    category: "bracelets",
    images: [
      "https://i.pinimg.com/originals/db/cf/82/dbcf823bcbee2d3be16a676e763d92cf.jpg",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600"
    ],
    material: "18k Yellow Gold",
    stone: "No stones",
    weight: "9.8g",
    dimensions: "Width: 4mm",
    featured: false,
    newArrival: true,
    bestSeller: false,
    stock: 9,
    threeModelType: "ring",
    threeModelConfig: {
      metalColor: "#D4AF37",
      stoneColor: "#D4AF37",
      scale: 1,
    }
  },
  {
    _id: "prod_11",
    name: "Verdant Aura studs",
    slug: "verdant-aura-studs",
    description: "Minimalist emerald studs, bezel-set in pure platinum to enhance the mesmerizing green depth of the gems.",
    price: 900000,
    category: "earrings",
    images: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600",
      "https://ir.ozone.ru/s3/multimedia-1-x/7611338301.jpg"
    ],
    material: "Platinum",
    stone: "1.0ct Round Colombian Emeralds",
    weight: "3.2g",
    dimensions: "Diameter: 6mm",
    featured: false,
    newArrival: false,
    bestSeller: true,
    stock: 14,
    threeModelType: "earring",
    threeModelConfig: {
      metalColor: "#E5E4E2",
      stoneColor: "#2e7d32",
      scale: 0.85,
    }
  },
  {
    _id: "prod_12",
    name: "Stellar Constellation Ring",
    slug: "stellar-constellation-ring",
    description: "An elegant white-gold cluster ring configured with multiple size diamond stones resembling stars in the night sky.",
    price: 1350000,
    category: "rings",
    images: [
      "https://i.pinimg.com/736x/39/45/e5/3945e5aca7703f94d326f5621dc62cde.jpg",
      "https://img-edg.joomcdn.net/e995847c4a01196b8215c5e7e850041a47df80e1_1024_1024.jpeg"
    ],
    material: "18k White Gold",
    stone: "1.5ct Brilliant Diamonds",
    weight: "5.1g",
    dimensions: "Band Width: 2.2mm",
    featured: true,
    newArrival: false,
    bestSeller: true,
    stock: 4,
    threeModelType: "ring",
    threeModelConfig: {
      metalColor: "#E5E4E2",
      stoneColor: "#E0F7FA",
      scale: 1,
    }
  },
  {
    _id: "prod_13",
    name: "Infinite Marquise Bracelet",
    slug: "infinite-marquise-bracelet",
    description: "An eternity line bracelet made entirely of link-connected marquise diamonds reflecting unmatched brilliance.",
    price: 3600000,
    category: "bracelets",
    images: [
      "https://i.pinimg.com/originals/db/cf/82/dbcf823bcbee2d3be16a676e763d92cf.jpg",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600"
    ],
    material: "18k White Gold",
    stone: "6.0ct VVS2 Marquise Diamonds",
    weight: "12.8g",
    dimensions: "Length: 17cm",
    featured: true,
    newArrival: true,
    bestSeller: false,
    stock: 3,
    threeModelType: "ring",
    threeModelConfig: {
      metalColor: "#E5E4E2",
      stoneColor: "#E0F7FA",
      scale: 1,
    }
  },
  {
    _id: "prod_14",
    name: "Baroque Droplets Necklace",
    slug: "baroque-droplets-necklace",
    description: "A cascade of teardrop diamond drops falling from a delicate gold collar, designed to contour the neckline beautifully.",
    price: 2850000,
    category: "necklaces",
    images: [
      "https://img.ltwebstatic.com/images3_spmp/2024/03/21/bd/17109890788af1d31991455d2fb018b694140ad51a_thumbnail_900x.webp",
      "https://img.joomcdn.net/bf2580aad0f8827a598b2e1fe8cb43b326465e5f_original.jpeg"
    ],
    material: "18k Yellow Gold",
    stone: "3.2ct Marquise and Pear Diamonds",
    weight: "11.2g",
    dimensions: "Length: 42cm",
    featured: false,
    newArrival: false,
    bestSeller: true,
    stock: 5,
    threeModelType: "necklace",
    threeModelConfig: {
      metalColor: "#D4AF37",
      stoneColor: "#E0F7FA",
      scale: 1,
    }
  },
  {
    _id: "prod_15",
    name: "Serenade Sapphire studs",
    slug: "serenade-sapphire-studs",
    description: "Stately blue sapphire studs framed by halo-configured diamond gems set in a crown of polished white gold.",
    price: 1050000,
    category: "earrings",
    images: [
      "https://ir.ozone.ru/s3/multimedia-1-x/7611338301.jpg",
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600"
    ],
    material: "18k White Gold",
    stone: "1.6ct Oval Blue Sapphires & Diamonds",
    weight: "4.1g",
    dimensions: "Diameter: 8mm",
    featured: true,
    newArrival: true,
    bestSeller: false,
    stock: 7,
    threeModelType: "earring",
    threeModelConfig: {
      metalColor: "#E5E4E2",
      stoneColor: "#0D47A1",
      scale: 0.9,
    }
  },
  {
    _id: "prod_16",
    name: "Maison Diamond Solitaire Suite",
    slug: "maison-solitaire-suite",
    description: "A luxury set containing a classic solitaire pendant necklace and matching solitaire studs.",
    price: 4200000,
    category: "sets",
    images: [
      "https://img-edg.joomcdn.net/673a2e96909b205359030613880b190e30099684_original.jpeg",
      "https://img.joomcdn.net/bf2580aad0f8827a598b2e1fe8cb43b326465e5f_original.jpeg"
    ],
    material: "Platinum",
    stone: "4.0ct Total VVS1 Round Solitaire Diamonds",
    weight: "14g",
    dimensions: "Standard Suite Sizes",
    featured: false,
    newArrival: false,
    bestSeller: true,
    stock: 2,
    threeModelType: "necklace",
    threeModelConfig: {
      metalColor: "#E5E4E2",
      stoneColor: "#E0F7FA",
      scale: 0.95,
    }
  },
  {
    _id: "prod_17",
    name: "Venus Rose Pearl Ring",
    slug: "venus-rose-pearl-ring",
    description: "A radiant pink south sea pearl sitting inside a sculpted rose gold floral cup encrusted with diamonds.",
    price: 1150000,
    category: "rings",
    images: [
      "https://i.pinimg.com/736x/e9/64/37/e96437871e84aaef8c51c0c031061068.jpg",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
    ],
    material: "18k Rose Gold",
    stone: "10mm Pink Pearl & 0.3ct Diamonds",
    weight: "5.4g",
    dimensions: "Band Width: 2.1mm",
    featured: false,
    newArrival: true,
    bestSeller: false,
    stock: 5,
    threeModelType: "ring",
    threeModelConfig: {
      metalColor: "#C5908E",
      stoneColor: "#FFF8E1",
      scale: 1,
    }
  },
  {
    _id: "prod_18",
    name: "Golden Cascade Chandelier Set",
    slug: "golden-cascade-chandelier-set",
    description: "A luxury set featuring cascading gold detailing with champagne diamond droplets. Includes chandelier earrings and a collar.",
    price: 6400000,
    category: "sets",
    images: [
      "https://img.joomcdn.net/e038308bc8245c066aff8809a841b00d95b5582d_original.jpeg",
      "https://img-edg.joomcdn.net/673a2e96909b205359030613880b190e30099684_original.jpeg"
    ],
    material: "18k Yellow Gold",
    stone: "8.5ct Champagne Diamonds",
    weight: "26.4g (Suite)",
    dimensions: "Standard Suite Sizes",
    featured: true,
    newArrival: false,
    bestSeller: true,
    stock: 1,
    threeModelType: "necklace",
    threeModelConfig: {
      metalColor: "#D4AF37",
      stoneColor: "#FFECB3",
      scale: 0.9,
    }
  }
];
