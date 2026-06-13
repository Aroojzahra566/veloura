export interface Review {
  id: string;
  productSlug: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified?: boolean;
}

export interface RatingSummary {
  average: number;
  count: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

export const reviews: Review[] = [
  {
    id: "r1",
    productSlug: "lumiere-blossom-necklace",
    author: "Sophie M.",
    rating: 5,
    title: "Absolutely stunning",
    body: "The craftsmanship is exquisite. The blossom pendant catches light beautifully and feels substantial without being heavy.",
    date: "March 12, 2024",
    verified: true,
  },
  {
    id: "r2",
    productSlug: "lumiere-blossom-necklace",
    author: "Claire R.",
    rating: 5,
    title: "Perfect everyday elegance",
    body: "I wear this daily and receive compliments constantly. The chain is delicate but durable — exactly what I hoped for.",
    date: "February 3, 2024",
    verified: true,
  },
  {
    id: "r3",
    productSlug: "aurora-pendant-necklace",
    author: "Emma L.",
    rating: 5,
    title: "A gift she adored",
    body: "Bought this for my mother's birthday. The pear diamond has incredible brilliance and the packaging felt truly luxurious.",
    date: "January 18, 2024",
    verified: true,
  },
  {
    id: "r4",
    productSlug: "aurora-pendant-necklace",
    author: "Nadia K.",
    rating: 4,
    title: "Beautiful, slightly delicate chain",
    body: "Gorgeous piece. I would suggest the 18-inch length for layering. Arrived within two days with complimentary shipping.",
    date: "December 8, 2023",
    verified: true,
  },
  {
    id: "r5",
    productSlug: "celestial-pear-ring",
    author: "James & Olivia",
    rating: 5,
    title: "She said yes",
    body: "The halo setting makes the center stone look even larger. Veloura's concierge helped us choose the perfect size.",
    date: "November 22, 2023",
    verified: true,
  },
  {
    id: "r6",
    productSlug: "celestial-pear-ring",
    author: "Hannah P.",
    rating: 5,
    title: "Beyond expectations",
    body: "The pavé work is flawless. It pairs beautifully with a simple gold band for a stacked look.",
    date: "October 5, 2023",
    verified: true,
  },
  {
    id: "r7",
    productSlug: "radiant-halo-ring",
    author: "Michael T.",
    rating: 5,
    title: "Worth every penny",
    body: "Proposed with this ring and the diamond sparkles from every angle. The engraved band detail is a lovely touch.",
    date: "September 14, 2023",
    verified: true,
  },
  {
    id: "r8",
    productSlug: "infinity-twist-band",
    author: "Rachel W.",
    rating: 4,
    title: "Elegant wedding band",
    body: "The twist design is unique without being overpowering. Comfortable for all-day wear.",
    date: "August 30, 2023",
    verified: true,
  },
  {
    id: "r9",
    productSlug: "petal-drop-earrings",
    author: "Isabella F.",
    rating: 5,
    title: "Showstoppers",
    body: "Wore these to a gala and they framed my face perfectly. Light enough to wear for hours.",
    date: "July 19, 2023",
    verified: true,
  },
  {
    id: "r10",
    productSlug: "luna-hoop-earrings",
    author: "Aria D.",
    rating: 5,
    title: "My new favorites",
    body: "Subtle micro-pavé adds just the right amount of sparkle. Great for work and evenings out.",
    date: "June 2, 2023",
    verified: true,
  },
  {
    id: "r11",
    productSlug: "eternity-diamond-band",
    author: "Victoria S.",
    rating: 5,
    title: "Timeless piece",
    body: "The channel setting feels secure and the diamonds are beautifully matched. A true heirloom piece.",
    date: "May 11, 2023",
    verified: true,
  },
  {
    id: "r12",
    productSlug: "grace-tennis-bracelet",
    author: "Diana M.",
    rating: 5,
    title: "Classic luxury",
    body: "Perfectly matched stones and a clasp that feels secure. Veloura's quality is evident in every detail.",
    date: "April 27, 2023",
    verified: true,
  },
  {
    id: "r13",
    productSlug: "solstice-gold-band",
    author: "Laura B.",
    rating: 4,
    title: "Sleek and modern",
    body: "Love the half-channel diamond design. Sizing was accurate and delivery was prompt.",
    date: "March 9, 2023",
    verified: true,
  },
];

export function getReviewsByProduct(slug: string): Review[] {
  return reviews.filter((r) => r.productSlug === slug);
}

export function getProductRatingSummary(slug: string): RatingSummary | null {
  const productReviews = getReviewsByProduct(slug);
  if (productReviews.length === 0) return null;

  const distribution: RatingSummary["distribution"] = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };

  let total = 0;
  for (const review of productReviews) {
    const star = Math.min(5, Math.max(1, review.rating)) as 1 | 2 | 3 | 4 | 5;
    distribution[star] += 1;
    total += review.rating;
  }

  return {
    average: Math.round((total / productReviews.length) * 10) / 10,
    count: productReviews.length,
    distribution,
  };
}
