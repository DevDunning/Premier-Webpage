export type FurnitureCategory = {
  slug: string;
  title: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  summary: string;
  introduction: string;
  highlights: string[];
  itemIds?: string[];
};

export const categories: FurnitureCategory[] = [
  {
    slug: "living-room",
    title: "Living Room Furniture",
    eyebrow: "Comfort for everyday living",
    image: "/images/Marley.jpg",
    imageAlt: "Coordinating living room furniture",
    summary:
      "Browse sofas, loveseats, accent chairs and lamps for your living room.",
    introduction:
      "Premier Furniture offers comfortable living room options across a range of styles, sizes, and budgets. Visit either showroom for current availability and help finding pieces that work together.",
    highlights: [
      "Sofas and loveseats",
      "Accent seating and lighting",
      "Coordinating living room collections",
    ],
  },
  {
    slug: "bedroom",
    title: "Bedroom Furniture",
    eyebrow: "A more comfortable retreat",
    image: "/images/products/PCB1170-bedroom-16.webp",
    imageAlt: "Ashley Makidern tan queen storage bed styled with pillows in a furnished bedroom",
    summary:
      "Find beds, dressers, nightstands, and coordinating pieces for a complete bedroom.",
    introduction:
      "From individual pieces to matching collections, our showroom team can help you plan a bedroom that fits your space, storage needs, and personal style.",
    highlights: [
      "Beds and headboards",
      "Dressers, chests, and mirrors",
      "Nightstands and matching collections",
    ],
  },
  {
    slug: "mattresses",
    title: "Mattresses",
    eyebrow: "Better rest starts here",
    image: "/images/beautyrestbase.png",
    imageAlt: "Premium mattress and adjustable base",
    summary:
      "Compare trusted mattress brands, comfort levels, and sleep solutions in person.",
    introduction:
      "Choosing a mattress is personal. Our team can help you compare comfort, construction, and support options from trusted brands available in our showrooms and by special order.",
    highlights: [
      "Multiple comfort and support options",
      "Trusted national mattress brands",
      "Foundations and adjustable bases",
    ],
  },
  {
    slug: "recliners",
    title: "Recliners",
    eyebrow: "Settle into real comfort",
    image: "/images/bestrecliner.jpg",
    imageAlt: "Upholstered reclining chair",
    summary:
      "Shop comfortable reclining seating designed for relaxation and everyday use.",
    introduction:
      "Visit Premier Furniture to compare recliner sizes, upholstery choices, comfort features, and trusted brands with help from our local showroom team.",
    highlights: [
      "Manual and power options",
      "Multiple sizes and upholstery choices",
      "Coordinating reclining seating",
    ],
  },
  {
    slug: "dining",
    title: "Dining Room Furniture",
    eyebrow: "Made for gathering",
    image: "/images/dining.jpg",
    imageAlt: "Dining table with coordinating chairs",
    summary:
      "Bring everyone together with dining tables, chairs, and coordinating sets.",
    introduction:
      "Whether you need a compact everyday table or a complete dining collection, our team can help you compare sizes, finishes, seating, and matching pieces.",
    highlights: [
      "Dining tables and chairs",
      "Standard and counter-height options",
      "Coordinating dining collections",
    ],
  },
  {
    slug: "coffee-tables",
    title: "Coffee & End Tables",
    eyebrow: "The finishing pieces",
    image: "/images/coffee.png",
    imageAlt: "Coordinating coffee table and end tables",
    summary:
      "Complete your room with coffee tables, end tables, and coordinating occasional pieces.",
    introduction:
      "The right occasional tables add function and help tie a room together. Browse coordinating shapes, finishes, storage features, and table sets in our showrooms.",
    highlights: [
      "Coffee and cocktail tables",
      "End and chairside tables",
      "Coordinating occasional table sets",
    ],
  },
  {
    "slug": "sectionals",
    "title": "Sectional Sofas",
    "eyebrow": "",
    "image": "/images/products/catnapper-abraxas-room.webp",
    "imageAlt": "Catnapper Abraxas sectional arranged in a living room",
    "summary": "Compare stationary, modular and reclining sectionals for your living room.",
    "introduction": "Start with the wall length and the side where you want the return. Check the configuration pictured against the arrangement available in the showroom.",
    "highlights": [
      "Modular configurations",
      "Stationary and reclining seats",
      "Sectional upholstery and finishes"
    ],
    "itemIds": [
      "193",
      "3345",
      "3145",
      "4047",
      "4375",
      "30901",
      "225"
    ]
  },
  {
    "slug": "lift-chairs",
    "title": "Power Lift Chairs",
    "eyebrow": "",
    "image": "/images/products/ashley-1790312-view-0.webp",
    "imageAlt": "Ashley Aureta charcoal power lift recliner",
    "summary": "Browse power lift chairs by brand, upholstery and model number.",
    "introduction": "Compare seat height, seat depth and the space behind the chair. Look at the upright and reclined positions where both views are available.",
    "highlights": [
      "Lift and recline controls",
      "Upholstery options",
      "Seat measurements"
    ],
    "itemIds": [
      "1760912",
      "1790312",
      "6390912",
      "4825",
      "4861",
      "4891",
      "11MZ13",
      "11BZ13",
      "54827"
    ]
  },
  {
    "slug": "bedroom-storage",
    "title": "Dressers, Chests & Nightstands",
    "eyebrow": "",
    "image": "/images/products/B440-46-retail-0.webp",
    "imageAlt": "Ashley Wynnlow five-drawer bedroom chest",
    "summary": "Compare bedside storage, wide dressers, tall chests and wardrobes.",
    "introduction": "Start with the space beside your bed or along the wall. Compare drawer counts and finishes, and check the room needed to open the drawers.",
    "highlights": [
      "Nightstands",
      "Dressers and drawer chests",
      "Wardrobes"
    ],
    "itemIds": [
      "B440-46",
      "B211-31",
      "B219-31",
      "B219-92",
      "B394-31",
      "B394-92",
      "467321-2",
      "263017",
      "195-055"
    ]
  },
  {
    "slug": "tv-stands",
    "title": "TV Stands & Entertainment Centers",
    "image": "/images/products/W808-68-room.jpg",
    "imageAlt": "Ashley Camdill TV stand in a furnished room",
    "summary": "Explore media furniture and compare cabinet widths.",
    "introduction": "Measure the space along the wall and the span of your TV feet. Use the cabinet measurements where listed to check your fit.",
    "highlights": [
      "TV stands",
      "Entertainment centers",
      "Cabinet dimensions"
    ],
    "itemIds": [
      "W808-68",
      "W2616"
    ],
    "eyebrow": ""
  },
];

export function getCategory(slug: string) {
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    throw new Error(`Unknown furniture category: ${slug}`);
  }

  return category;
}