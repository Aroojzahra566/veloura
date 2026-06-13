export interface Product {
  slug: string;
  name: string;
  price: number;
  description: string;
  metal: string;
  chainLength?: string;
  category: "necklaces" | "rings" | "earrings" | "bracelets";
  badge?: string;
  collection?: string;
  images: string[];
  thumbnail: string;
}

export interface CollectionCategory {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  productSlug: string;
}

export interface ShopCategory {
  slug: string;
  label: string;
  href: string;
}

export const shopCategories: ShopCategory[] = [
  { slug: "all", label: "All Jewelry", href: "/shop" },
  { slug: "necklaces", label: "Necklaces", href: "/shop?category=necklaces" },
  { slug: "rings", label: "Rings", href: "/shop?category=rings" },
  { slug: "earrings", label: "Earrings", href: "/shop?category=earrings" },
  { slug: "bracelets", label: "Bracelets", href: "/shop?category=bracelets" },
];

export const products: Product[] = [
  {
    slug: "lumiere-blossom-necklace",
    name: "Lumière Blossom Necklace",
    price: 1250,
    description:
      "A delicate heart pendant with lustrous pearl accents on a fine 18K gold chain.",
    metal: "18K Yellow Gold",
    chainLength: "16 inches",
    category: "necklaces",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/heart-pearl-necklace.jpg",
    images: [
      "/images/products/heart-pearl-necklace.jpg",
      "/images/products/dainty-gold-necklace.jpg",
      "/images/products/pearl-bow-necklace-set.jpg",
    ],
  },
  {
    slug: "aurora-pendant-necklace",
    name: "Aurora Pendant Necklace",
    price: 1680,
    description:
      "A pearl pendant in a polished gold crescent setting on a delicate chain.",
    metal: "18K Yellow Gold",
    chainLength: "18 inches",
    category: "necklaces",
    badge: "BESTSELLER",
    collection: "bestsellers",
    thumbnail: "/images/products/pearl-bow-necklace-set.jpg",
    images: [
      "/images/products/pearl-bow-necklace-set.jpg",
      "/images/products/dainty-gold-necklace.jpg",
      "/images/products/heart-pearl-necklace.jpg",
    ],
  },
  {
    slug: "celestial-pear-ring",
    name: "Emerald Oval Ring",
    price: 2680,
    description:
      "An oval-cut emerald centerpiece in a refined gold setting — timeless colour with modern elegance.",
    metal: "18K Yellow Gold",
    category: "rings",
    badge: "BESTSELLER",
    collection: "bestsellers",
    thumbnail: "/images/products/rings/ring-emerald-oval.jpg",
    images: ["/images/products/rings/ring-emerald-oval.jpg"],
  },
  {
    slug: "radiant-halo-ring",
    name: "Radiant Halo Ring",
    price: 3200,
    description:
      "A brilliant-cut center stone with a diamond halo and polished gold band for unforgettable proposals.",
    metal: "18K Yellow Gold",
    category: "rings",
    badge: "EXCLUSIVE",
    collection: "engagement",
    thumbnail: "/images/products/rings/ring-engagement-elegance.jpg",
    images: ["/images/products/rings/ring-engagement-elegance.jpg"],
  },
  {
    slug: "infinity-twist-band",
    name: "Infinity Diamond Ring",
    price: 1990,
    description:
      "An infinity-inspired design with pavé diamonds — a symbol of love without end.",
    metal: "18K Yellow Gold",
    category: "rings",
    collection: "weddings",
    thumbnail: "/images/products/rings/ring-infinity.jpg",
    images: ["/images/products/rings/ring-infinity.jpg"],
  },
  {
    slug: "solstice-gold-band",
    name: "Solstice Diamond Set",
    price: 1580,
    description:
      "A curated gold ring set with brilliant diamonds — layered luxury for every occasion.",
    metal: "18K Yellow Gold",
    category: "rings",
    badge: "NEW",
    collection: "fine-jewelry",
    thumbnail: "/images/products/rings/ring-gold-diamond-set.jpg",
    images: ["/images/products/rings/ring-gold-diamond-set.jpg"],
  },
  {
    slug: "wedding-duo-rings",
    name: "Wedding Duo Bands",
    price: 2240,
    description:
      "Matching his-and-hers gold bands crafted for the perfect wedding day pairing.",
    metal: "18K Yellow Gold",
    category: "rings",
    badge: "NEW",
    collection: "weddings",
    thumbnail: "/images/products/rings/ring-wedding-duo.jpg",
    images: ["/images/products/rings/ring-wedding-duo.jpg"],
  },
  {
    slug: "opal-leaf-ring",
    name: "Opal Leaf Ring",
    price: 1320,
    description:
      "A delicate leaf motif cradling a luminous white opal on an adjustable gold band.",
    metal: "18K Yellow Gold",
    category: "rings",
    collection: "fine-jewelry",
    thumbnail: "/images/products/rings/ring-opal-leaf.jpg",
    images: ["/images/products/rings/ring-opal-leaf.jpg"],
  },
  {
    slug: "clover-band-ring",
    name: "Clover Band Ring",
    price: 980,
    description:
      "An open-band clover design with sparkling cubic zirconia — lucky charm elegance.",
    metal: "18K Yellow Gold",
    category: "rings",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/rings/ring-purple-clover.jpg",
    images: ["/images/products/rings/ring-purple-clover.jpg"],
  },
  {
    slug: "classic-solitaire-ring",
    name: "Classic Solitaire Ring",
    price: 2890,
    description:
      "A single brilliant diamond on a tapered gold band — pure, iconic sophistication.",
    metal: "18K Yellow Gold",
    category: "rings",
    badge: "BESTSELLER",
    collection: "engagement",
    thumbnail: "/images/products/rings/ring-56.jpg",
    images: ["/images/products/rings/ring-56.jpg"],
  },
  {
    slug: "heritage-gold-band",
    name: "Heritage Gold Band",
    price: 1180,
    description:
      "A warm polished gold band with a heritage-inspired profile — understated luxury.",
    metal: "18K Yellow Gold",
    category: "rings",
    collection: "fine-jewelry",
    thumbnail: "/images/products/rings/ring-45.jpg",
    images: ["/images/products/rings/ring-45.jpg"],
  },
  {
    slug: "petal-drop-earrings",
    name: "Petal Drop Earrings",
    price: 1450,
    description:
      "Lustrous pearl drops on sculptural gold hoops — soft movement and everyday elegance.",
    metal: "18K Yellow Gold",
    category: "earrings",
    badge: "EXCLUSIVE",
    collection: "bestsellers",
    thumbnail: "/images/products/pearl-hoop-earrings.jpg",
    images: [
      "/images/products/pearl-hoop-earrings.jpg",
      "/images/products/pearl-drop-earrings.jpg",
      "/images/products/pearl-drop-earrings-alt.jpg",
    ],
  },
  {
    slug: "luna-hoop-earrings",
    name: "Pearl Petal Drop Earrings",
    price: 980,
    description:
      "Soft pearl drops on slender gold hooks — graceful movement with a refined, feminine glow.",
    metal: "18K Yellow Gold",
    category: "earrings",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/pearl-drop-earrings.jpg",
    images: [
      "/images/products/pearl-drop-earrings.jpg",
      "/images/products/pearl-drop-earrings-alt.jpg",
      "/images/products/earrings/silver-pearl-flower-earrings.jpg",
    ],
  },
  {
    slug: "eternity-diamond-band",
    name: "Eternity Diamond Band",
    price: 2100,
    description:
      "A continuous row of hand-set brilliant diamonds in a channel setting on a polished gold band.",
    metal: "18K Yellow Gold",
    category: "rings",
    badge: "LIMITED",
    collection: "fine-jewelry",
    thumbnail: "/images/products/eternity-band-ring.jpg",
    images: [
      "/images/products/eternity-band-ring.jpg",
      "/images/products/pave-wedding-bands.jpg",
      "/images/products/rings/ring-56.jpg",
    ],
  },
  {
    slug: "grace-tennis-bracelet",
    name: "Grace Tennis Bracelet",
    price: 2850,
    description:
      "A classic tennis bracelet with perfectly matched diamonds in an 18K gold setting.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    badge: "BESTSELLER",
    collection: "bestsellers",
    thumbnail: "/images/products/tennis-bracelet.jpg",
    images: [
      "/images/products/tennis-bracelet.jpg",
      "/images/products/bracelets/luxury-wedding-bangle.jpg",
      "/images/products/bracelets/eternal-sparkle-bangle.jpg",
    ],
  },
  {
    slug: "diamond-knot-bangle",
    name: "Diamond Knot Bangle",
    price: 1250,
    description:
      "An intertwined gold knot design accented with brilliant pavé diamonds — sculptural elegance for the wrist.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    badge: "NEW",
    collection: "bestsellers",
    thumbnail: "/images/products/knot-bangle.jpg",
    images: [
      "/images/products/knot-bangle.jpg",
      "/images/products/wedding-bangle.jpg",
      "/images/products/bracelets/luxury-wedding-bangle.jpg",
    ],
  },
  {
    slug: "timeless-oval-halo-necklace",
    name: "Timeless Oval Halo Necklace",
    price: 1980,
    description:
      "An oval-cut centre stone with a brilliant halo, presented in a luxury velvet gift box.",
    metal: "18K White Gold",
    chainLength: "18 inches",
    category: "necklaces",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-oval-halo-necklace.jpg",
    images: ["/images/products/gifts/gift-oval-halo-necklace.jpg"],
  },
  {
    slug: "golden-amour-heart-studs",
    name: "Golden Amour Heart Studs",
    price: 890,
    description:
      "Polished puffed heart studs in warm gold — a romantic gift she will treasure.",
    metal: "18K Yellow Gold",
    category: "earrings",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-golden-heart-studs.jpg",
    images: ["/images/products/gifts/gift-golden-heart-studs.jpg"],
  },
  {
    slug: "classic-solitaire-pendant",
    name: "Classic Solitaire Pendant",
    price: 2240,
    description:
      "A round brilliant solitaire on a fine chain, nestled in champagne velvet packaging.",
    metal: "18K White Gold",
    chainLength: "18 inches",
    category: "necklaces",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-solitaire-pendant.jpg",
    images: ["/images/products/gifts/gift-solitaire-pendant.jpg"],
  },
  {
    slug: "golden-hoop-essentials",
    name: "Golden Hoop Essentials",
    price: 1420,
    description:
      "A curated collection of five gold hoop styles — from delicate huggies to statement twists.",
    metal: "18K Yellow Gold",
    category: "earrings",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-hoop-collection.jpg",
    images: ["/images/products/gifts/gift-hoop-collection.jpg"],
  },
  {
    slug: "golden-elegance-bracelet-set",
    name: "Golden Elegance Bracelet Set",
    price: 1780,
    description:
      "Five distinctive gold bracelets and bangles — layered luxury in one exquisite gift.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-bracelet-collection.jpg",
    images: ["/images/products/gifts/gift-bracelet-collection.jpg"],
  },
  {
    slug: "floral-orbit-jewelry-set",
    name: "Floral Orbit Jewelry Set",
    price: 1650,
    description:
      "A matching necklace and stud earrings with floral pavé circles — modern romance, gift-ready.",
    metal: "18K Yellow Gold",
    chainLength: "17 inches",
    category: "necklaces",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-floral-orbit-set.jpg",
    images: ["/images/products/gifts/gift-floral-orbit-set.jpg"],
  },
  {
    slug: "pearl-radiance-gift-set",
    name: "Pearl Radiance Gift Set",
    price: 1890,
    description:
      "Lustrous pearl centres with crystal halos — a coordinated pendant and earring gift ensemble.",
    metal: "18K Yellow Gold",
    chainLength: "17 inches",
    category: "necklaces",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-pearl-radiance-set.webp",
    images: ["/images/products/gifts/gift-pearl-radiance-set.webp"],
  },
  {
    slug: "crystal-wreath-gift-set",
    name: "Crystal Wreath Gift Set",
    price: 1720,
    description:
      "Openwork crystal wreaths in polished gold — an elegant necklace and earring pairing.",
    metal: "18K Yellow Gold",
    chainLength: "17 inches",
    category: "necklaces",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-crystal-wreath-set.webp",
    images: ["/images/products/gifts/gift-crystal-wreath-set.webp"],
  },
  {
    slug: "pearl-leaf-drop-earrings",
    name: "Pearl Leaf Drop Earrings",
    price: 1280,
    description:
      "Botanical leaf drops with mother-of-pearl and crystal accents — refined artistry for her.",
    metal: "18K Yellow Gold",
    category: "earrings",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/gifts/gift-pearl-leaf-drops.webp",
    images: ["/images/products/gifts/gift-pearl-leaf-drops.webp"],
  },
  {
    slug: "gold-bezel-solitaire-necklace",
    name: "Gold Bezel Solitaire Necklace",
    price: 1890,
    description:
      "A brilliant round stone in a smooth gold bezel on a delicate chain — minimalist everyday luxury.",
    metal: "18K Yellow Gold",
    chainLength: "18 inches",
    category: "necklaces",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/necklaces/bezel-solitaire-necklace.jpg",
    images: ["/images/products/necklaces/bezel-solitaire-necklace.jpg"],
  },
  {
    slug: "eternal-circles-necklace",
    name: "Eternal Circles Necklace",
    price: 1540,
    description:
      "Interlocking polished and pavé circles on satin — a symbol of connection and enduring love.",
    metal: "18K Yellow Gold",
    chainLength: "17 inches",
    category: "necklaces",
    badge: "BESTSELLER",
    collection: "bestsellers",
    thumbnail: "/images/products/necklaces/eternal-circles-necklace.jpg",
    images: ["/images/products/necklaces/eternal-circles-necklace.jpg"],
  },
  {
    slug: "tri-tone-trinity-necklace",
    name: "Tri-Tone Trinity Necklace",
    price: 1680,
    description:
      "Three interlocking rings in yellow, rose, and white gold tones on a fine cable chain.",
    metal: "Tri-Tone Gold",
    chainLength: "17 inches",
    category: "necklaces",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/necklaces/tri-tone-trinity-necklace.jpg",
    images: ["/images/products/necklaces/tri-tone-trinity-necklace.jpg"],
  },
  {
    slug: "lab-diamond-pendant-necklace",
    name: "Lab Diamond Pendant Necklace",
    price: 2120,
    description:
      "A radiant lab-grown diamond solitaire on a polished gold chain — sustainable brilliance.",
    metal: "18K Yellow Gold",
    chainLength: "18 inches",
    category: "necklaces",
    badge: "EXCLUSIVE",
    collection: "fine-jewelry",
    thumbnail: "/images/products/necklaces/lab-diamond-pendant.jpg",
    images: ["/images/products/necklaces/lab-diamond-pendant.jpg"],
  },
  {
    slug: "artisan-statement-necklace",
    name: "Artisan Statement Necklace",
    price: 1450,
    description:
      "Handcrafted artistry with a sculptural pendant — bold elegance for evening occasions.",
    metal: "18K Yellow Gold",
    chainLength: "16 inches",
    category: "necklaces",
    collection: "fine-jewelry",
    thumbnail: "/images/products/necklaces/artisan-statement-necklace.jpg",
    images: ["/images/products/necklaces/artisan-statement-necklace.jpg"],
  },
  {
    slug: "delicate-heart-duo-set",
    name: "Delicate Heart Duo Set",
    price: 1380,
    description:
      "A matching heart necklace and earring duo — romantic, gift-ready, and effortlessly pretty.",
    metal: "18K Yellow Gold",
    chainLength: "16 inches",
    category: "necklaces",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/necklaces/heart-duo-gift-set.jpg",
    images: ["/images/products/necklaces/heart-duo-gift-set.jpg"],
  },
  {
    slug: "silver-pearl-flower-earrings",
    name: "Silver Pearl Flower Earrings",
    price: 920,
    description:
      "Delicate floral studs with luminous pearls — feminine grace in polished silver tone.",
    metal: "18K White Gold",
    category: "earrings",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/earrings/silver-pearl-flower-earrings.jpg",
    images: ["/images/products/earrings/silver-pearl-flower-earrings.jpg"],
  },
  {
    slug: "bridal-sculptural-pearl-earrings",
    name: "Bridal Sculptural Pearl Earrings",
    price: 1180,
    description:
      "Sculptural pearl drops designed for the modern bride — soft light, refined silhouette.",
    metal: "18K Yellow Gold",
    category: "earrings",
    badge: "EXCLUSIVE",
    collection: "weddings",
    thumbnail: "/images/products/earrings/bridal-pearl-earrings.jpg",
    images: ["/images/products/earrings/bridal-pearl-earrings.jpg"],
  },
  {
    slug: "luxe-diamond-hoop-earrings",
    name: "Luxe Diamond Hoop Earrings",
    price: 1640,
    description:
      "Classic gold hoops adorned with a row of brilliant diamonds — timeless red-carpet shine.",
    metal: "18K Yellow Gold",
    category: "earrings",
    badge: "BESTSELLER",
    collection: "bestsellers",
    thumbnail: "/images/products/earrings/luxe-diamond-hoop-earrings.jpg",
    images: ["/images/products/earrings/luxe-diamond-hoop-earrings.jpg"],
  },
  {
    slug: "gold-love-knot-cuff",
    name: "Gold Love Knot Cuff",
    price: 980,
    description:
      "An open cuff with a polished love knot and beaded terminals — dainty symbolism for her.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/bracelets/gold-love-knot-cuff.jpg",
    images: ["/images/products/bracelets/gold-love-knot-cuff.jpg"],
  },
  {
    slug: "eternal-sparkle-bangle",
    name: "Eternal Sparkle Bangle",
    price: 1340,
    description:
      "A sleek gold bangle with flush-set crystals around the band — modern minimal brilliance.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/bracelets/eternal-sparkle-bangle.jpg",
    images: ["/images/products/bracelets/eternal-sparkle-bangle.jpg"],
  },
  {
    slug: "rhinestone-cross-cuff",
    name: "Rhinestone Cross Cuff",
    price: 860,
    description:
      "A crossed-band cuff with rhinestone beads — elegant daily wear with a touch of sparkle.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    badge: "GIFT",
    collection: "gifts",
    thumbnail: "/images/products/bracelets/rhinestone-cross-cuff.webp",
    images: ["/images/products/bracelets/rhinestone-cross-cuff.webp"],
  },
  {
    slug: "noor-zewar-bracelet",
    name: "Noor Zewar Bracelet",
    price: 1120,
    description:
      "A refined bracelet with shimmering zircon accents — luminous style for day or evening.",
    metal: "Sterling Silver",
    category: "bracelets",
    collection: "fine-jewelry",
    thumbnail: "/images/products/bracelets/noor-zewar-bracelet.webp",
    images: ["/images/products/bracelets/noor-zewar-bracelet.webp"],
  },
  {
    slug: "polished-cuff-bracelet",
    name: "Polished Cuff Bracelet",
    price: 1050,
    description:
      "A bold polished gold cuff with a mirror finish — statement simplicity done right.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/bracelets/polished-cuff-bracelet.jpg",
    images: ["/images/products/bracelets/polished-cuff-bracelet.jpg"],
  },
  {
    slug: "luxury-wedding-bangle",
    name: "Luxury Wedding Bangle",
    price: 1890,
    description:
      "A substantial gold bangle crafted for wedding celebrations — heirloom-worthy shine.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    collection: "weddings",
    thumbnail: "/images/products/bracelets/luxury-wedding-bangle.jpg",
    images: ["/images/products/bracelets/luxury-wedding-bangle.jpg"],
  },
  {
    slug: "crystal-line-bangle-gold",
    name: "Crystal Line Bangle — Gold",
    price: 1280,
    description:
      "A hinged gold bangle with a continuous line of inset crystals — sleek and radiant.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    collection: "fine-jewelry",
    thumbnail: "/images/products/bracelets/crystal-line-bangle-1.jpg",
    images: ["/images/products/bracelets/crystal-line-bangle-1.jpg"],
  },
  {
    slug: "crystal-line-bangle-rose",
    name: "Crystal Line Bangle — Rose",
    price: 1280,
    description:
      "Rose gold tone bangle with flush-set crystals — warm, modern, and effortlessly chic.",
    metal: "18K Rose Gold",
    category: "bracelets",
    collection: "fine-jewelry",
    thumbnail: "/images/products/bracelets/crystal-line-bangle-2.jpg",
    images: ["/images/products/bracelets/crystal-line-bangle-2.jpg"],
  },
  {
    slug: "crystal-line-bangle-silver",
    name: "Crystal Line Bangle — Silver",
    price: 1180,
    description:
      "Cool-toned bangle with a crystal line detail — versatile elegance for every outfit.",
    metal: "18K White Gold",
    category: "bracelets",
    collection: "fine-jewelry",
    thumbnail: "/images/products/bracelets/crystal-line-bangle-3.jpg",
    images: ["/images/products/bracelets/crystal-line-bangle-3.jpg"],
  },
  {
    slug: "new-arrivals-bangle",
    name: "New Arrivals Bangle",
    price: 1420,
    description:
      "Our latest bangle design — polished gold with refined crystal accents, just arrived.",
    metal: "18K Yellow Gold",
    category: "bracelets",
    badge: "NEW",
    collection: "new-in",
    thumbnail: "/images/products/bracelets/new-arrivals-bangle.webp",
    images: ["/images/products/bracelets/new-arrivals-bangle.webp"],
  },
];

export const collectionCategories: CollectionCategory[] = [
  {
    slug: "new-in",
    title: "NEW IN",
    subtitle: "Explore Now",
    image: "/images/products/necklaces/tri-tone-trinity-necklace.jpg",
    productSlug: "tri-tone-trinity-necklace",
  },
  {
    slug: "bestsellers",
    title: "BESTSELLERS",
    subtitle: "Explore Now",
    image: "/images/products/necklaces/eternal-circles-necklace.jpg",
    productSlug: "eternal-circles-necklace",
  },
  {
    slug: "engagement",
    title: "ENGAGEMENT",
    subtitle: "Explore Now",
    image: "/images/products/rings/ring-engagement-elegance.jpg",
    productSlug: "radiant-halo-ring",
  },
  {
    slug: "weddings",
    title: "WEDDINGS",
    subtitle: "Explore Now",
    image: "/images/products/rings/ring-wedding-duo.jpg",
    productSlug: "wedding-duo-rings",
  },
  {
    slug: "gifts",
    title: "GIFTS",
    subtitle: "Explore Now",
    image: "/images/products/gifts/gift-oval-halo-necklace.jpg",
    productSlug: "timeless-oval-halo-necklace",
  },
  {
    slug: "fine-jewelry",
    title: "FINE JEWELRY",
    subtitle: "Explore Now",
    image: "/images/products/bracelets/eternal-sparkle-bangle.jpg",
    productSlug: "eternal-sparkle-bangle",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category?: string): Product[] {
  if (!category || category === "all") return products;
  return products.filter((p) => p.category === category);
}

export function getProductsByCollection(collection?: string): Product[] {
  if (!collection) return products;
  if (collection === "gifts") {
    return products.filter(
      (p) => p.collection === "gifts" && p.badge === "GIFT"
    );
  }
  return products.filter((p) => p.collection === collection);
}

export function searchProducts(query: string): Product[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];

  const words = trimmed.split(/\s+/).filter(Boolean);

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.description,
      product.metal,
      product.category,
      product.collection ?? "",
      product.badge ?? "",
      product.slug.replace(/-/g, " "),
      categoryLabels[product.category],
    ]
      .join(" ")
      .toLowerCase();

    return words.every((word) => haystack.includes(word));
  });
}

export function getShopProducts(options: {
  category?: string;
  collection?: string;
  query?: string;
}): Product[] {
  const { category, collection, query } = options;

  if (query?.trim()) {
    let results = searchProducts(query);
    if (collection) {
      if (collection === "gifts") {
        results = results.filter(
          (p) => p.collection === "gifts" && p.badge === "GIFT"
        );
      } else {
        results = results.filter((p) => p.collection === collection);
      }
    } else if (category && category !== "all") {
      results = results.filter((p) => p.category === category);
    }
    return results;
  }

  if (collection) return getProductsByCollection(collection);
  return getProductsByCategory(category);
}

export function formatPrice(price: number): string {
  return `$${price.toLocaleString()}`;
}

export const categoryLabels: Record<string, string> = {
  all: "All Jewelry",
  necklaces: "Necklaces",
  rings: "Rings",
  earrings: "Earrings",
  bracelets: "Bracelets",
};
