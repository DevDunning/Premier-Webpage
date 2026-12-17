import { catalogPhotos } from "@/lib/catalogPhotos";
export type ClearanceItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  imageSource: string;
  roomImage?: string;
  additionalImages?: string[];
  stagedPhoto?: boolean;
  condition?: string;
  /** Fixed price in US dollars. */
  price: number;
  showroom?: "mckenzie" | "unionCity";
  status: "available" | "sold";
};

export const clearanceItems: ClearanceItem[] = [
  {
    "id": "3380294",
    "name": "Ashley Boxberg Reclining Loveseat with Console",
    "description": "Two reclining seats in Bark brown flank a lift-top storage console with two cup holders.",
    "image": "/images/products/boxberg-bark-clearance-room.webp",
    "imageAlt": "Boxberg Bark loveseat in a furnished living room",
    "stagedPhoto": true,
    "additionalImages": [
      ...catalogPhotos("3380294"),
      "/images/products/clearance-33802-94-SW-P1-KO.webp",
      "/images/products/clearance-33802-94-OPEN-SW-P1-KO.webp"
    ],
    "imageSource": "https://store.ashleyfurniture.com.bn/products/boxberg-reclining-loveseat-with-console",
    "price": 828,
    "status": "available"
  },
  {
    "id": "8200115",
    "name": "Ashley Yacolt Power Reclining Sofa",
    "description": "Fog gray faux leather, dual power reclining seats, and adjustable headrests. Call to confirm availability and the condition of the clearance piece.",
    "image": "/images/clearance/8200115-retailer.jpg",
    "imageAlt": "Ashley Yacolt power reclining sofa in Fog gray",
    "imageSource": "https://bloomsflooringfurniture.com/reclining-sofas",
    additionalImages: catalogPhotos("8200115"),
    "roomImage": "/images/clearance/8200115-alternate.webp",
    "price": 1388,
    "status": "available"
  },
  {
    "id": "59476",
    "name": "Acme Parklon Blue Recliner",
    "description": "A manual recliner with blue microfiber upholstery, pillow-top arms and a side release lever. Measures 36″ wide × 36″ deep × 41″ high.",
    "image": "/images/products/clearance-parklon-5.webp",
    "imageAlt": "Parklon blue microfiber recliner in a furnished room",
    "additionalImages": [
      ...catalogPhotos("59476"),
      "/images/products/clearance-parklon-2.webp",
      "/images/products/clearance-parklon-4.webp",
      "/images/products/clearance-parklon-3.webp"
    ],
    "stagedPhoto": true,
    "imageSource": "https://www.kamrox.com/products/acme-parklon-blue-microfiber-recliner-motion-kamrox-59476",
    "price": 449,
    "status": "available"
  }
];

export type AdditionalClearanceOffer = {
  reference: string;
  name: string;
  price: number;
  id?: string;
  description: string;
  photoPage?: string;
  status: "available" | "sold";
  showroom?: "mckenzie" | "unionCity";
  condition?: string;
  photos?: string[];
  pieces?: {
    Sofa: string[];
    Loveseat: string[];
  };
};

export const additionalClearanceOffers: AdditionalClearanceOffer[] = [
  {
    reference: "home-run-gray",
    "name": "HomeRun Gray Sofa & Loveseat Set",
    "description": "Two coordinating pieces in gray upholstery. The green-tag price covers the HomeRun sofa and loveseat together.",
    status: "available",
    "price": 1500
  },
  {
    reference: "coaster-set",
    "name": "Coaster Sofa & Loveseat Set",
    "description": "A Coaster sofa and coordinating loveseat, priced together as a two-piece clearance set.",
    status: "available",
    "price": 1698
  },
  {
    reference: "crushed-beige",
    "name": "Crushed Beige Sofa & Loveseat Set",
    photos: catalogPhotos("crushed-beige"),
    "photoPage": "https://www.buddyrents.com/delta-furniture-sofa-and-loveseat-3000-22s-l-crushed-beige.html",
    "description": "A sofa and matching loveseat in Crushed Beige upholstery. The listed price includes both pieces.",
    status: "available",
    "price": 998
  },
  {
    reference: "black-floor-mirror",
    name: "Black Tilting Floor Mirror",
    price: 199,
    status: "available",
    description: "A full-length mirror with a wide black frame that tilts between two side supports on curved feet.",
  }
];
