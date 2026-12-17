export type GalleryProduct = {
  id: string;
  category: string;
  name: string;
  brand: string;
  description: string;
  images: string[];
  imageLabels?: string[];
  photoNote?: string;
  source: string;
  imageSource?: string;
  stagedPhoto?: boolean;
  storeReference?: boolean;
  collectionReference?: boolean;
  specifications?: Record<string, string>;
};

export type CatalogItem = Omit<GalleryProduct, "source" | "imageSource">;

export const products: GalleryProduct[] = [
  {
    "id": "PC8350515",
    "category": "living-room",
    "name": "Mixed Motion Shadow Power Reclining Sofa",
    "brand": "Ashley",
    "description": "Power reclining end seats and adjustable headrests frame a drop-down center table with reading lights and charging. The Shadow upholstery has a charcoal look.",
    "images": [
      "/images/products/pc8350515-retail-0.webp",
      "/images/products/pc8350515-retail-1.webp",
      "/images/products/pc8350515-retail-2.webp"
    ],
    "source": "https://www.lunafurn.com/collections/all/products/mixed-motion-shadow-power-reclining-sofa-pc8350515-ashley",
    "imageSource": "https://cdn.shopify.com/s/files/1/2536/5012/files/83505-15-CLSD-4X3-CROP.jpg?v=1779266352",
    "specifications": {
      "Item type": "Sofa",
      "Finish": "Shadow",
      "Motion": "Power recline",
      "Features": "Drop-down table, USB-A and USB-C, wireless charging"
    }
  },
  {
    "id": "PC8350518",
    "category": "living-room",
    "name": "Mixed Motion Shadow Power Reclining Loveseat",
    "brand": "Ashley",
    "description": "Two power reclining seats with adjustable headrests flank a console with cupholders and storage.",
    "images": [
      "/images/products/pc8350518-retail-0.webp",
      "/images/products/pc8350518-retail-1.webp",
      "/images/products/pc8350518-retail-2.webp"
    ],
    "source": "https://www.lunafurn.com/collections/all/products/mixed-motion-shadow-power-reclining-loveseat-with-console-pc8350518-ashley",
    "imageSource": "https://cdn.shopify.com/s/files/1/2536/5012/files/83505-18-CLSD-4X3-CROP.jpg?v=1779266347",
    "specifications": {
      "Item type": "Loveseat",
      "Finish": "Shadow",
      "Motion": "Power recline",
      "Features": "Center console, USB-A and USB-C"
    }
  },
  {
    "id": "2200315",
    "category": "living-room",
    "name": "Next-Gen DuraPella Sand Power Reclining Sofa",
    "brand": "Ashley",
    "description": "Adjustable headrests and extended footrests pair with water-repellent performance upholstery. A drop-down table gives you a place for drinks and devices.",
    "images": [
      "/images/products/2200315-retail-0.webp",
      "/images/products/2200315-retail-1.webp",
      "/images/products/2200315-retail-2.webp"
    ],
    "source": "https://www.lunafurn.com/products/next-gen-durapella-sand-power-reclining-sofa",
    "imageSource": "https://cdn.shopify.com/s/files/1/2536/5012/products/Next-Gen-DuraPella-Sand-Power-Reclining-Sofa-Luna-Furniture-24082207834166.jpg?v=1766899278",
    "specifications": {
      "Item type": "Sofa",
      "Finish": "Sand",
      "Motion": "Power recline",
      "Upholstery": "Water-repellent faux leather",
      "Features": "Wireless and USB charging"
    }
  },
  {
    "id": "2200318",
    "category": "living-room",
    "name": "Next-Gen DuraPella Sand Power Reclining Loveseat",
    "brand": "Ashley",
    "description": "Two powered seats in Sand upholstery share a center console with storage and cupholders. The adjustable headrests move independently.",
    "images": [
      "/images/products/2200318-retail-0.webp",
      "/images/products/2200318-retail-1.webp",
      "/images/products/2200318-retail-2.webp"
    ],
    "source": "https://www.lunafurn.com/collections/loveseats/products/next-gen-durapella-sand-power-reclining-loveseat-with-console",
    "imageSource": "https://cdn.shopify.com/s/files/1/2536/5012/products/Next-Gen-DuraPella-Sand-Power-Reclining-Loveseat-with-Console-Luna-Furniture-24082100879414.jpg?v=1766899239",
    "specifications": {
      "Item type": "Loveseat",
      "Finish": "Sand",
      "Motion": "Power recline",
      "Upholstery": "Water-repellent faux leather",
      "Features": "Center console, wireless and USB charging"
    }
  },
  {
    "id": "PCU1340061",
    "category": "recliners",
    "name": "Flynwood Espresso Swivel Glider Recliner",
    "brand": "Ashley",
    "description": "A pull handle reclines the seat, while the base glides and swivels 360 degrees. Espresso leather covers the main contact surfaces with matching faux leather elsewhere.",
    "images": [
      "/images/products/pcu1340061-retail-0.webp"
    ],
    "source": "https://barlowsfurniture.com/products/flynwood-swivel-glider-recliner",
    "imageSource": "https://cdn.shopify.com/s/files/1/0534/3690/7685/files/studio_6a9a6d56228897239141788509030.jpg?v=1790870505",
    "specifications": {
      "Item type": "Recliner",
      "Finish": "Espresso",
      "Motion": "Manual recline, swivel and glide",
      "Dimensions": "35″ W × 40″ D × 42″ H"
    }
  },
  {
    "id": "PC5260625",
    "category": "recliners",
    "name": "Rampant Gunmetal Rocker Recliner",
    "brand": "Ashley",
    "description": "A manual rocker recliner with padded arms, a tall back and textured Gunmetal upholstery. Some retailers list this model as Stayfish.",
    "images": [
      "/images/products/pc5260625-retail-0.webp",
      "/images/products/pc5260625-retail-1.webp",
      "/images/products/pc5260625-retail-2.webp"
    ],
    "source": "https://www.discountfurnitureofthecarolinas.com/products/signature-design-by-ashley-stayfish-rocker-fabric-recliner-pc5260625",
    "imageSource": "https://cdn.shopify.com/s/files/1/0820/9294/9801/files/826694_1.jpg?v=1791229959",
    "specifications": {
      "Item type": "Recliner",
      "Finish": "Gunmetal",
      "Motion": "Manual rocker recliner",
      "Upholstery": "Polyester"
    }
  },
  {
    "id": "1030125",
    "category": "recliners",
    "name": "McGann Manual Rocker Recliner",
    "brand": "Ashley",
    "description": "A walnut faux-leather recliner with one-pull reclining and an easy rocking motion.",
    "images": [
      "/images/products/1030125.webp",
      "/images/products/1030125-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=1030125",
    "specifications": {
      "Upholstery": "Walnut faux leather",
      "Motion": "Manual rocker recliner",
      "Wall clearance": "12″",
      "Item type": "Recliner"
    }
  },
  {
    "id": "7650425",
    "category": "recliners",
    "name": "Draycoll Manual Rocker Recliner",
    "brand": "Ashley",
    "description": "A slate manual recliner with a rocking base.",
    "images": [
      "/images/products/7650425-retail-0.webp",
      "/images/products/7650425.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=7650425",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Slate",
      "Motion": "Manual"
    }
  },
  {
    "id": "7500825",
    "category": "recliners",
    "name": "Darcy Manual Recliner",
    "brand": "Ashley",
    "description": "The Darcy rocks gently when upright and reclines with a pull of the side handle. Padded armrests and attached cushions give it a relaxed feel.",
    "images": [
      "/images/products/7500825-retail-0.webp",
      "/images/products/7500825.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=7500825",
    "specifications": {
      "Color": "Black",
      "Motion": "Manual rocker recliner",
      "Cushions": "Foam wrapped in poly fiber",
      "Item type": "Recliner"
    },
    "stagedPhoto": true
  },
  {
    "id": "3990425",
    "category": "recliners",
    "name": "Stoneland Chocolate Manual Recliner",
    "brand": "Ashley",
    "description": "A manual recliner in chocolate brown.",
    "images": [
      "/images/products/3990425-retail-0.webp",
      "/images/products/3990425.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=3990425",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Chocolate",
      "Motion": "Manual"
    }
  },
  {
    "id": "1760912",
    "category": "recliners",
    "name": "Snowfield Gunmetal Power Lift Recliner",
    "brand": "Ashley",
    "description": "A powered lift chair with a seat that tilts forward to help you stand.",
    "images": [
      "/images/products/1760912-retail-0.webp",
      "/images/products/1760912.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=1760912",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Lift chair",
      "Motion": "Power"
    }
  },
  {
    "id": "4060539",
    "category": "living-room",
    "name": "Cashton Blue Queen Sleeper Sofa",
    "brand": "Ashley",
    "description": "A stationary sofa with a pull-out bed for overnight guests.",
    "images": [
      "/images/products/4060539.webp",
      "/images/products/4060539-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=4060539",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Sleeper",
      "Showroom color": "Blue",
      "Motion": "Stationary"
    }
  },
  {
    "id": "5210738",
    "category": "living-room",
    "name": "Colleton Leather Sofa",
    "brand": "Ashley",
    "description": "A dark brown sofa with rolled arms and nailhead trim. It measures 92 inches wide and 40 inches deep.",
    "images": [
      "/images/products/5210738-retail-0.webp",
      "/images/products/5210738.webp",
      "/images/products/5210738-detail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=5210738",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Dark Brown",
      "Motion": "Stationary"
    }
  },
  {
    "id": "5950538",
    "category": "living-room",
    "name": "Stonemeade Nutmeg Sofa",
    "brand": "Ashley",
    "description": "A stationary sofa in nutmeg upholstery with three seat cushions.",
    "images": [
      "/images/products/5950538-retail-0.webp",
      "/images/products/5950538.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=5950538",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Nutmeg",
      "Motion": "Stationary"
    }
  },
  {
    "id": "B440-46",
    "category": "bedroom",
    "name": "Wynnlow Five-Drawer Chest",
    "brand": "Ashley",
    "description": "A tall chest with five drawers for folded clothes or linens.",
    "images": [
      "/images/products/B440-46.webp",
      "/images/products/B440-46-detail-0.webp",
      "/images/products/B440-46-detail-1.webp",
      "/images/products/B440-46-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=B440-46",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Chest"
    }
  },
  {
    "id": "B211-31",
    "category": "bedroom",
    "name": "Drystan Dresser",
    "brand": "Ashley",
    "description": "A six-drawer dresser from the Drystan bedroom collection. Ask about coordinating pieces.",
    "images": [
      "/images/products/B211-31-detail-0.webp",
      "/images/products/B211-31.webp",
      "/images/products/B211-31-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=B211-31",
    "stagedPhoto": true,
    "specifications": {
      "Drawers": "Six"
    }
  },
  {
    "id": "T237-13",
    "category": "coffee-tables",
    "name": "Guystone Three-Piece Coffee Table Set",
    "brand": "Ashley",
    "description": "A three-piece set with a coffee table and two matching end tables.",
    "images": [
      "/images/products/T237-13.webp",
      "/images/products/T237-13-retail-0.webp",
      "/images/products/T237-13-retail-1.webp",
      "/images/products/T237-13-retail-2.webp",
      "/images/products/T237-13-retail-3.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=T237-13",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Cocktail set",
      "Showroom color": "Greystone"
    }
  },
  {
    "id": "T411-13",
    "category": "coffee-tables",
    "name": "Roybeck Coffee Table Set",
    "brand": "Ashley",
    "description": "Three round tables with open lower shelves: one coffee table and two end tables.",
    "images": [
      "/images/products/T411-13-retail-0.webp",
      "/images/products/T411-13.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=T411-13",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Cocktail set",
      "Showroom color": "Dark Brown"
    }
  },
  {
    "id": "T637-3",
    "category": "coffee-tables",
    "name": "Bolanburg Oak and White End Table",
    "brand": "Ashley",
    "description": "A rectangular end table with a drawer and an open lower shelf.",
    "images": [
      "/images/products/T637-3.webp",
      "/images/products/T637-3-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=T637-3",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "End table"
    }
  },
  {
    "id": "T499-6",
    "category": "coffee-tables",
    "name": "Norcastle Round Glass-Top End Table",
    "brand": "Ashley",
    "description": "A round glass-top end table with a brown frame.",
    "images": [
      "/images/products/T499-6.webp",
      "/images/products/T499-6-alternate.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=T499-6",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "End table",
      "Showroom color": "Brown"
    }
  },
  {
    "id": "D642-32",
    "category": "dining",
    "name": "Robbinsdale Counter Height Extension Table",
    "brand": "Ashley",
    "description": "An antique white counter height table with extension leaves. Shown with matching Robbinsdale bar stools. Call for available seating and set configurations.",
    "images": [
      "/images/products/D642-group-retail-0.webp",
      "/images/products/D642-32.webp",
      "/images/products/D642-32-detail-0.webp",
      "/images/products/D642-group-retail-1.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=D642-32",
    "stagedPhoto": true,
    "specifications": {
      "Showroom inventory configuration": "Table and 6 stools"
    }
  },
  {
    "id": "D546-13",
    "category": "dining",
    "name": "Valebeck Two-Tone Counter Height Table",
    "brand": "Ashley",
    "description": "A brown tabletop and white trestle base pair with coordinating Valebeck counter stools. Call for available seating and set configurations.",
    "images": [
      "/images/products/D546-group-retail-0.webp",
      "/images/products/D546-13.webp",
      "/images/products/D546-group-retail-1.webp",
      "/images/products/D546-group-retail-2.webp",
      "/images/products/D546-group-retail-3.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=D546-13",
    "stagedPhoto": true,
    "specifications": {
      "Showroom inventory configuration": "Table and 4 stools"
    }
  },
  {
    "id": "D647-60",
    "category": "dining",
    "name": "Bolanburg Dining Server",
    "brand": "Ashley",
    "description": "A dining server with three cabinet doors for storing serving pieces.",
    "images": [
      "/images/products/D647-60.webp",
      "/images/products/D647-60-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=D647-60",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Server"
    }
  },
  {
    "id": "T974-2",
    "category": "coffee-tables",
    "name": "Cabalynn Light Brown End Table",
    "brand": "Ashley",
    "description": "A square end table with a drawer and an open shelf.",
    "images": [
      "/images/products/T974-2.webp",
      "/images/products/T974-2-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=T974-2",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "End table"
    }
  },
  {
    "id": "5210735",
    "category": "living-room",
    "name": "Colleton Dark Brown Loveseat",
    "brand": "Ashley",
    "description": "A two-seat stationary loveseat in dark brown.",
    "images": [
      "/images/products/5210735-retail-0.webp",
      "/images/products/5210735.webp",
      "/images/products/5210735-retail-1.webp",
      "/images/products/5210735-retail-2.webp",
      "/images/products/5210735-retail-3.webp"
    ],
    "source": "https://www.ashleyfurniture.com/on/demandware.store/Sites-Ashley-US-Site/default/Product-Show?pid=5210735",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Dark Brown",
      "Motion": "Stationary"
    }
  },
  {
    "id": "D469-124",
    "category": "dining",
    "name": "Kavara Counter Height Bar Stool",
    "brand": "Ashley",
    "description": "A slat-back counter stool in a medium brown finish with a footrest. It measures 18 inches wide, 21 inches deep, and 43 inches high.",
    "images": [
      "/images/products/D469-124.webp",
      "/images/products/D469-124-alternate.webp"
    ],
    "source": "https://cdn.ashley.com/assets/D469-124.jpg",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Stools"
    }
  },
  {
    "id": "TA",
    "category": "mattresses",
    "name": "TEMPUR-Adapt Medium",
    "brand": "Tempur-Pedic",
    "description": "Shown in Twin XL with a medium feel.",
    "images": [
      "/images/products/TA.webp",
      "/images/products/TA-alternate.webp"
    ],
    "source": "https://www.tempurpedic.com/shop-mattresses/",
    "stagedPhoto": true,
    "storeReference": true,
    "specifications": {
      "Size": "Twin XL",
      "Item type": "Mattress",
      "Feel": "Medium"
    }
  },
  {
    "id": "TAH",
    "category": "mattresses",
    "name": "TEMPUR-Adapt Medium Hybrid",
    "brand": "Tempur-Pedic",
    "description": "Shown in Twin XL with a medium hybrid feel.",
    "images": [
      "/images/products/TAH-alternate.webp",
      "/images/products/TAH.webp"
    ],
    "source": "https://www.tempurpedic.com/shop-mattresses/",
    "stagedPhoto": true,
    "storeReference": true,
    "specifications": {
      "Size": "Twin XL",
      "Item type": "Mattress",
      "Feel": "Medium"
    }
  },
  {
    "id": "TPA",
    "category": "mattresses",
    "name": "TEMPUR-ProAdapt Medium Hybrid",
    "brand": "Tempur-Pedic",
    "description": "Shown in Queen with a medium hybrid feel.",
    "images": [
      "/images/products/TPA.webp",
      "/images/products/TPA-alternate.webp"
    ],
    "source": "https://www.tempurpedic.com/shop-mattresses/",
    "stagedPhoto": true,
    "storeReference": true,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Medium"
    }
  },
  {
    "id": "TPB",
    "category": "mattresses",
    "name": "TEMPUR-ProBreeze Medium Hybrid",
    "brand": "Tempur-Pedic",
    "description": "Shown in Queen with a medium hybrid feel.",
    "images": [
      "/images/products/TPB.webp",
      "/images/products/TPB-detail.webp"
    ],
    "source": "https://www.tempurpedic.com/shop-mattresses/",
    "stagedPhoto": true,
    "storeReference": true,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Medium"
    }
  },
  {
    "id": "T808-6",
    "category": "coffee-tables",
    "name": "Camdill End Table",
    "description": "A compact round table with a reeded base and a faux Carrara marble top for a lamp, drink, or remote.",
    "images": [
      "/images/products/T808-6-room.jpg",
      "/images/products/T808-6-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/p/camdill_end_table/T808-6.html",
    "stagedPhoto": true,
    "brand": "Ashley",
    "specifications": {
      "Finish": "Light Brown / White",
      "Dimensions": "18.13″ W × 18.13″ D × 23.75″ H",
      "Materials": "Hardwood solids, melamine laminate, and MDF"
    }
  },
  {
    "id": "T808-8",
    "category": "coffee-tables",
    "name": "Camdill Coffee Table",
    "description": "A round coffee table with a reeded base and a faux Carrara marble top. Built-in casters make it easier to move when you need more floor space.",
    "images": [
      "/images/products/T808-8-room.jpg",
      "/images/products/T808-8-detail.jpg"
    ],
    "source": "https://www.ashleyfurniture.com/p/camdill_coffee_table/T808-8.html",
    "brand": "Ashley",
    "specifications": {
      "Finish": "Light Brown / White",
      "Dimensions": "42″ W × 42″ D × 17.5″ H",
      "Materials": "Hardwood solids, melamine laminate, and MDF"
    },
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/T808-8-4X3-CROP.jpg"
  },
  {
    "id": "W808-68",
    "category": "living-room",
    "name": "Camdill 80-Inch TV Stand",
    "description": "A light wood-tone media console with a faux marble top. The open center keeps equipment within reach, and two cabinets give you space to tuck accessories away.",
    "images": [
      "/images/products/W808-68-room.jpg",
      "/images/products/W808-68-detail.jpg",
      "/images/products/W808-68-retail-0.webp"
    ],
    "source": "https://www.ashleyfurniture.com/p/camdill_80_tv_stand/W808-68.html",
    "brand": "Ashley",
    "specifications": {
      "Dimensions": "79.5″ W × 18.5″ D × 24.5″ H",
      "Storage": "Open center shelving and two cabinets with adjustable shelves",
      "Item type": "Entertainment center"
    },
    "stagedPhoto": true,
    "imageSource": "https://www.discountfurnitureofthecarolinas.com/products/signature-design-by-ashley-camdill-tv-stand-w808-68"
  },
  {
    "id": "PC9022042A",
    "category": "recliners",
    "name": "Flinlock Triple Power Glider Recliner with Audio",
    "description": "A home theater recliner with built-in audio, powered adjustments, and a gliding seat. Heat and massage controls are within reach.",
    "images": [
      "/images/products/PC9022042A-room.jpg",
      "/images/products/PC9022042A-alternate.webp"
    ],
    "source": "https://lab.ashleyfurniture.com/p/flinlock_power_glider_recliner_with_audio_system/9022042A.html",
    "stagedPhoto": true,
    "brand": "Ashley",
    "specifications": {
      "Color": "Caramel",
      "Dimensions": "36.25″ W × 38.5″ D × 41.5″ H",
      "Wall clearance": "3.25″",
      "Power adjustments": "Recline, headrest, and lumbar support"
    }
  },
  {
    "id": "5760438",
    "category": "living-room",
    "name": "Carianna Leather Sofa",
    "description": "A warm brown sofa with rolled arms, turned feet, and three seat cushions. The wide seating area gives you room to stretch out.",
    "specifications": {
      "Dimensions": "101″ W × 40″ D × 40″ H",
      "Upholstery": "Leather on seating areas with matching faux leather elsewhere",
      "Minimum doorway": "36″",
      "Item type": "Sofa"
    },
    "images": [
      "/images/products/5760438-room.jpg",
      "/images/products/5760438-alternate.webp"
    ],
    "source": "https://www.ashleyfurniture.com/p/carianna_sofa/5760438.html",
    "stagedPhoto": true,
    "brand": "Ashley"
  },
  {
    "id": "4450425",
    "category": "recliners",
    "name": "Kegler Manual Rocker Recliner",
    "description": "A softly padded rocker with a pull handle for reclining. The neutral Putty upholstery pairs easily with other seating.",
    "specifications": {
      "Color": "Putty",
      "Upholstery": "100% polyester",
      "Dimensions": "39″ W × 45″ D × 42″ H",
      "Wall clearance": "12″"
    },
    "images": [
      "/images/products/4450425-retail-0.webp",
      "/images/products/4450425-detail.jpg"
    ],
    "source": "https://www.ashleyfurniture.com/p/kegler_recliner/4450425.html",
    "brand": "Ashley",
    "stagedPhoto": true
  },
  {
    "id": "PC6530825",
    "category": "recliners",
    "name": "Status Check Rocker Recliner",
    "description": "A caramel faux-leather rocker recliner with cushioned armrests and a side pull handle.",
    "specifications": {
      "Color": "Caramel",
      "Upholstery": "Faux leather",
      "Motion": "Manual reclining and rocking"
    },
    "images": [
      "/images/products/PC6530825-alternate.webp",
      "/images/products/PC6530825-retailer.jpg"
    ],
    "source": "https://www.shopwesco.com/furniture/living-room/living-room-furniture/recliners/ashley-furniture/PC6530825",
    "imageSource": "https://fwohio.com/cdn/shop/files/PC6530825.jpg?v=1741639372",
    "brand": "Ashley",
    "stagedPhoto": true
  },
  {
    "id": "W1121-76",
    "category": "living-room",
    "name": "Dovander Brown Display Cabinet",
    "brand": "Ashley",
    "description": "Display books and ceramics on the open shelves of this walnut-finish cabinet. The lower doors conceal storage behind champagne-colored handles.",
    "images": [
      "/images/products/W1121-76-retail-0.webp",
      "/images/products/W1121-76-alternate.webp"
    ],
    "source": "https://ornatehome.com/products/dovander-brown-display-cabinet-w1121-76-ashley",
    "stagedPhoto": true,
    "specifications": {
      "Finish": "Walnut",
      "Storage": "Open shelves and enclosed lower cabinet"
    }
  },
  {
    "id": "700812149-1050",
    "name": "Black Series One Extra Firm",
    "category": "mattresses",
    "brand": "Beautyrest",
    "description": "An extra-firm quilted surface with pocketed coils underneath. The individually wrapped springs respond independently when one sleeper changes position.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Extra firm",
      "Item type": "Mattress"
    },
    "images": [
      "/images/products/700812149-1050-room.webp",
      "/images/products/700812149-1050-studio.webp",
      "/images/products/700812149-1050-detail.webp"
    ],
    "source": "https://www.abt.com/Beautyrest-Black-Series-One-Mattress-Extra-Firm-Queen-7008121491050/p/206455.html",
    "stagedPhoto": true
  },
  {
    "id": "700812151-1050",
    "name": "Black Series One Medium",
    "category": "mattresses",
    "brand": "Beautyrest",
    "description": "A medium-feel mattress with a quilted top and individually wrapped coils. Its comfort layers offer more give than the extra-firm Series One.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Medium",
      "Item type": "Mattress"
    },
    "images": [
      "/images/products/700812151-1050-room.webp",
      "/images/products/700812151-1050-studio.webp",
      "/images/products/700812151-1050-detail.webp"
    ],
    "source": "https://www.abt.com/Beautyrest-Black-Series-One-Mattress-Medium-Queen-7008121511050/p/207555.html",
    "stagedPhoto": true
  },
  {
    "id": "700812157-1050",
    "name": "Black Series One Plush Pillow Top",
    "category": "mattresses",
    "brand": "Beautyrest",
    "description": "A sewn-on pillow top adds a soft, cushioned surface above the Series One coil support system.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Plush pillow top",
      "Item type": "Mattress"
    },
    "images": [
      "/images/products/700812157-1050-room.webp",
      "/images/products/700812157-1050-studio.webp",
      "/images/products/700812157-1050-detail.webp"
    ],
    "source": "https://www.abt.com/Beautyrest-Black-Series-One-Mattress-Plush-Pillow-Top-Queen-7008121571050/p/207558.html",
    "stagedPhoto": true
  },
  {
    "id": "700812161-1050",
    "name": "Black Series Two Plush",
    "category": "mattresses",
    "brand": "Beautyrest",
    "description": "A plush tight-top mattress with gel comfort foam and individually wrapped coils. The quilted surface has a lower-profile edge than a pillow top.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Plush"
    },
    "images": [
      "/images/products/700812161-1050-room.webp",
      "/images/products/700812161-1050-studio.webp",
      "/images/products/700812161-1050-detail.webp"
    ],
    "source": "https://www.abt.com/Beautyrest-Black-Series-Two-Mattress-Plush-Queen-7008121611050/p/206458.html",
    "stagedPhoto": true
  },
  {
    "id": "700812552-1050",
    "name": "World Class Level Four Plush",
    "category": "mattresses",
    "brand": "Beautyrest",
    "description": "A quilted plush mattress with high-density comfort foam over individually wrapped coils. The gallery includes a close-up of the tufted surface.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Plush"
    },
    "images": [
      "/images/products/700812552-1050-room.webp",
      "/images/products/700812552-1050-studio.webp",
      "/images/products/700812552-1050-detail.webp"
    ],
    "source": "https://www.abt.com/Beautyrest-World-Class-Mattress-Level-4-Plush-Queen-7008125521050/p/219262.html",
    "stagedPhoto": true
  },
  {
    "id": "700812771-1050",
    "name": "World Class Hybrid Level Four Medium Apex Top",
    "category": "mattresses",
    "brand": "Beautyrest",
    "description": "A medium hybrid with an Apex Top layer of memory foam over pocketed coils. The smooth sleep surface and reinforced edges distinguish it from the quilted Level Four plush model.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Medium"
    },
    "images": [
      "/images/products/700812771-1050-room.webp",
      "/images/products/700812771-1050-studio.webp",
      "/images/products/700812771-1050-detail.webp"
    ],
    "source": "https://www.abt.com/Beautyrest-World-Class-Hybrid-Mattress-Level-4-Medium-Apex-Top-Queen-7008127711050/p/219310.html",
    "stagedPhoto": true
  },
  {
    "id": "T700-9",
    "name": "Carlibrie Lift-Top Coffee Table",
    "category": "coffee-tables",
    "description": "The top lifts toward the sofa to create a raised surface for a laptop or a meal. The open shelf underneath keeps books and remotes within reach.",
    "specifications": {
      "Finish": "Warm brown",
      "Features": "Lift top, open lower shelf, and fluted trim"
    },
    "stagedPhoto": true,
    "source": "https://store.ashley.sa/products/carlibrie-lift-top-cocktail-table-ashley-homestore",
    "brand": "Ashley",
    "images": [
      "/images/products/T700-9-gallery-1.webp",
      "/images/products/T700-9-gallery-3.webp",
      "/images/products/T700-9-gallery-0.webp",
      "/images/products/T700-9-gallery-2.webp",
      "/images/products/T700-9-gallery-4.webp"
    ]
  },
  {
    "id": "T700-3",
    "name": "Carlibrie End Table",
    "category": "coffee-tables",
    "description": "A warm brown end table with fluted posts and a lower shelf for baskets or books. Its finish and trim coordinate with the Carlibrie lift-top coffee table.",
    "specifications": {
      "Dimensions": "22″ W × 26″ D × 24.13″ H",
      "Materials": "Hardwood solids, poplar veneer, and MDF",
      "Storage": "Open lower shelf"
    },
    "stagedPhoto": true,
    "source": "https://www.ashleyfurniture.com/p/carlibrie_end_table/T700-3.html",
    "brand": "Ashley",
    "images": [
      "/images/products/T700-3-gallery-0.webp",
      "/images/products/T700-3-gallery-1.webp"
    ]
  },
  {
    "id": "T193-13",
    "name": "Fawndell Three-Piece Table Set",
    "category": "coffee-tables",
    "description": "A round coffee table and two matching end tables combine light brown tops with antiqued white bases. The set gives a sofa and its flanking seats a coordinated surface for lamps and drinks.",
    "specifications": {
      "Includes": "One coffee table and two end tables",
      "Coffee table": "40″ W × 40″ D × 19.13″ H",
      "Each end table": "24″ W × 24″ D × 24″ H",
      "Materials": "Hardwood solids, wood veneer, and MDF"
    },
    "source": "https://www.lowes.com/pd/Signature-Design-by-Ashley-Fawndell-Brown-White-Table-Set/7589671",
    "brand": "Ashley",
    "images": [
      "/images/products/T193-13-gallery-0.webp",
      "/images/products/T193-13-gallery-2.webp",
      "/images/products/T193-13-gallery-4.webp"
    ]
  },
  {
    "id": "PC9930642A",
    "name": "Pineland Power Glider Recliner with Audio",
    "category": "recliners",
    "description": "This pewter power recliner pairs a gliding seat with integrated speakers. Flip-top armrests provide storage, and a remote controls the comfort settings.",
    "specifications": {
      "Color": "Pewter",
      "Motion": "Power recline and glide",
      "Features": "Integrated audio, heat, massage, and LED lighting"
    },
    "source": "https://www.rentacenter.com/en-us/p/furniture/living-rooms/recliners-and-accent-chairs/signature-design-by-ashley-pineland-power-glider-recliner-with-audio-system-pewter-pc9930642a/200055361.html",
    "brand": "Ashley",
    "images": [
      "/images/products/PC9930642A-gallery-2.webp",
      "/images/products/PC9930642A-gallery-0.webp"
    ]
  },
  {
    "id": "CB-INFINITY-2500",
    "category": "mattresses",
    "name": "Infinity 2500 Hybrid Luxury Euro Top",
    "brand": "Capital Bedding",
    "description": "A hand-tufted Euro top layers gel memory foam over wrapped coils. The quilted surface and cushioned transition layers give the mattress its layered feel.",
    "specifications": {
      "Construction": "Hybrid Euro top",
      "Cover": "Cooling knit",
      "Support": "Wrapped coils with perimeter support"
    },
    "images": [
      "/images/products/CB-INFINITY-2500-view-0.webp",
      "/images/products/CB-INFINITY-2500-view-1.webp"
    ],
    "source": "https://www.capitalbedding.net/capital-products-2024/infinity-2500-euro-top",
    "storeReference": true
  },
  {
    "id": "CB-DOVER",
    "category": "mattresses",
    "name": "Dover Hybrid Euro Top",
    "brand": "Capital Bedding",
    "description": "A plush Euro top sits above a latex comfort layer and three zones of fabric-wrapped coils. Foam surrounds the coil unit at the edge.",
    "specifications": {
      "Profile": "15 inches",
      "Construction": "Hybrid Euro top",
      "Comfort": "Luracor latex and quilted foam"
    },
    "images": [
      "/images/products/CB-DOVER-view-0.webp",
      "/images/products/CB-DOVER-view-1.webp"
    ],
    "source": "https://www.capitalbedding.net/capital-products-2024/dover-hybrid-euro-top",
    "storeReference": true
  },
  {
    "id": "CB-VITALITY-PT",
    "category": "mattresses",
    "name": "Vitality Pillow Top",
    "brand": "Capital Bedding",
    "description": "A cushioned pillow top combines quilted foam with a three-zone pocketed coil core and a foam-encased edge.",
    "specifications": {
      "Feel": "Medium plush",
      "Construction": "Pillow top",
      "Support": "Three-zone pocketed coils"
    },
    "images": [
      "/images/products/CB-VITALITY-PT-view-0.webp",
      "/images/products/CB-VITALITY-PT-view-1.webp"
    ],
    "source": "https://www.capitalbedding.net/capital-products-2024/vitality-pillow-top",
    "storeReference": true
  },
  {
    "id": "CB-ALPINE-CF",
    "category": "mattresses",
    "name": "Alpine Cushion Firm",
    "brand": "Capital Bedding",
    "description": "The Alpine Cushion Firm pairs a quilted comfort surface with individually wrapped coils. The manufacturer’s cutaway shows the foam layers and encased coil unit.",
    "specifications": {
      "Feel": "Cushion firm",
      "Profile": "14 inches",
      "Support": "Foam-encased coils"
    },
    "images": [
      "/images/products/CB-ALPINE-CF-view-0.webp"
    ],
    "source": "https://www.capitalbedding.net/capital-products-2024/alpine-%2F-everest",
    "storeReference": true
  },
  {
    "id": "500800081-1050",
    "category": "mattresses",
    "name": "iComfort Aveda Medium",
    "brand": "Serta",
    "description": "The Aveda has a smooth sleep surface and a medium foam feel. Its 11.5-inch profile is the lowest of the three iComfort models shown here.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Medium",
      "Profile": "11.5 inches"
    },
    "images": [
      "/images/products/500800081-1050-view-2.webp",
      "/images/products/500800081-1050-view-3.webp",
      "/images/products/500800081-1050-view-1.webp"
    ],
    "source": "https://detfurniture.com/products/serta-icomfort-mattress-aveda-medium",
    "stagedPhoto": true
  },
  {
    "id": "500802372-1050",
    "category": "mattresses",
    "name": "iComfort Iona Plush",
    "brand": "Serta",
    "description": "The Iona combines a plush memory-foam feel with a smooth top. Its 13-inch profile sits between the Aveda and Aspire models.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Plush",
      "Profile": "13 inches",
      "Base compatibility": "Adjustable base compatible"
    },
    "images": [
      "/images/products/500802372-1050-view-0.webp",
      "/images/products/500802372-1050-view-1.webp"
    ],
    "source": "https://www.livingoodsonline.com/product/serta-icomfort-iona-13-memory-foam-plush-smooth-top-queen-mattress-500802372-1050-1550915",
    "stagedPhoto": true
  },
  {
    "id": "500802952-1050",
    "category": "mattresses",
    "name": "iComfort Aspire Plush",
    "brand": "Serta",
    "description": "A plush memory-foam mattress with a smooth top and a 14-inch profile. Ask about flat and adjustable base options.",
    "specifications": {
      "Size": "Queen",
      "Feel": "Plush",
      "Profile": "14 inches",
      "Item type": "Mattress"
    },
    "images": [
      "/images/products/500802952-1050-view-0.webp"
    ],
    "source": "https://www.colders.com/product/serta-icomfort-aspire-14-memory-foam-plush-smooth-top-queen-mattress-500802952-1050-1550988",
    "stagedPhoto": true
  },
  {
    "id": "L204174",
    "category": "living-room",
    "name": "Makara Metal Table Lamp",
    "brand": "Ashley",
    "description": "A textured black metal frame rests on a warm wood base. The narrow rectangular shade works beside a sofa or on a console.",
    "specifications": {
      "Dimensions": "13″ W × 8.88″ D × 28.25″ H",
      "Materials": "Metal and wood",
      "Finish": "Black and warm brown",
      "Item type": "Table lamp"
    },
    "images": [
      "/images/products/L204174-view-0.webp"
    ],
    "source": "https://store.ashleyfurniture.jp/products/makara-table-lamp",
    "stagedPhoto": true
  },
  {
    "id": "L243004",
    "category": "living-room",
    "name": "Shavontae Table Lamp",
    "brand": "Ashley",
    "description": "A tapered gray base and light drum shade give the Shavontae a slim silhouette for an end table or nightstand.",
    "specifications": {
      "Dimensions": "13.25″ W × 13.25″ D × 27.5″ H",
      "Finish": "Gray",
      "Item type": "Table lamp"
    },
    "images": [
      "/images/products/L243004-view-0.webp",
      "/images/products/L243004-view-2.webp"
    ],
    "source": "https://www.ashleyfurniture.com/p/shavontae_table_lamp_set_of_2/L243004.html",
    "stagedPhoto": true
  },
  {
    "id": "62651",
    "name": "Hollins Power Reclining Sofa",
    "brand": "Catnapper",
    "category": "living-room",
    "description": "Two extra-wide reclining seats share a tall back. The side controls include a USB port.",
    "specifications": {
      "Dimensions": "88″ W × 42″ D × 42″ H",
      "Upholstery": "Polyester faux leather",
      "Finish shown": "Coffee",
      "Item type": "Sofa"
    },
    "images": [
      "/images/products/hollins-coffee-room.webp",
      "/images/products/62651-sofa.webp"
    ],
    "source": "https://catnapper.com/Products/Reclining-Sofas/265?sub=0",
    "stagedPhoto": true
  },
  {
    "id": "62652",
    "name": "Hollins Power Reclining Loveseat",
    "brand": "Catnapper",
    "category": "living-room",
    "description": "The coordinating two-seat loveseat pairs power recline with gel-cushioned coil seating and USB charging.",
    "specifications": {
      "Dimensions": "70″ W × 42″ D × 42″ H",
      "Upholstery": "Polyester faux leather",
      "Finish shown": "Coffee",
      "Item type": "Loveseat"
    },
    "images": [
      "/images/products/hollins-coffee-room.webp",
      "/images/products/62652-loveseat.webp",
      "/images/products/62652-reclined.webp"
    ],
    "source": "https://catnapper.com/Products/Reclining-Sofas/265?sub=0",
    "stagedPhoto": true
  },
  {
    "id": "62831",
    "name": "Ada Triple Power Reclining Sofa",
    "brand": "Catnapper",
    "category": "living-room",
    "description": "All three seats recline, and the power headrests adjust independently of the sofa back. Slim track arms frame the Moss upholstery.",
    "specifications": {
      "Dimensions": "90″ W × 46″ D × 44″ H",
      "Fabric": "Moss textured polyester",
      "Features": "Three recliners and power headrests",
      "Item type": "Sofa"
    },
    "images": [
      "/images/products/ada-moss-room.webp",
      "/images/products/62831-moss-sofa.webp"
    ],
    "source": "https://catnapper.com/Products/Reclining-Sofas/283?sub=0",
    "stagedPhoto": true
  },
  {
    "id": "62832",
    "name": "Ada Power Reclining Loveseat",
    "brand": "Catnapper",
    "category": "living-room",
    "description": "Two power reclining seats with adjustable headrests, slim track arms and textured Moss upholstery.",
    "specifications": {
      "Dimensions": "64″ W × 46″ D × 40″ H",
      "Fabric": "Moss textured polyester",
      "Features": "Power reclining and adjustable headrests",
      "Item type": "Loveseat"
    },
    "images": [
      "/images/products/ada-moss-room.webp",
      "/images/products/62832-moss-loveseat.webp"
    ],
    "source": "https://catnapper.com/Products/Reclining-Sofas/283?sub=0",
    "stagedPhoto": true,
    "imageSource": "https://johnstonsignature.com/products/ada-power-adjustable-headrest-power-reclining-loveseat-moss"
  },
  {
    "id": "S21E",
    "name": "Lumira Stationary Sofa",
    "brand": "Best Home Furnishings",
    "category": "living-room",
    "description": "An 86-inch sofa with rounded arms and two accent pillows. The last image shows the Praline fabric available in our showroom.",
    "specifications": {
      "Width": "86 inches",
      "Motion": "Stationary",
      "Tagged upholstery": "Praline · 20199",
      "Item type": "Sofa"
    },
    "images": [
      "/images/products/S21E-angle-0.webp",
      "/images/products/S21E-angle-1.webp",
      "/images/products/S21E-angle-2.webp",
      "/images/products/best-20199-praline.webp"
    ],
    "source": "https://www.sofasandsectionals.com/lumira-86-sofa-120-colors-by-best-home-furnishings",
    "stagedPhoto": false
  },
  {
    "id": "C21E",
    "name": "Lumira Stationary Chair",
    "brand": "Best Home Furnishings",
    "category": "living-room",
    "description": "A single-seat companion to the Lumira sofa, with a cushioned back and rounded arms. The last image is the Praline fabric swatch.",
    "specifications": {
      "Motion": "Stationary",
      "Tagged upholstery": "Praline · 20199",
      "Item type": "Accent chair"
    },
    "images": [
      "/images/products/C21E-angle-0.webp",
      "/images/products/C21E-angle-1.webp",
      "/images/products/C21E-angle-2.webp",
      "/images/products/best-20199-praline.webp"
    ],
    "source": "https://www.sofasandsectionals.com/lumira-chair-120-fabrics-by-best-home-furnishings",
    "stagedPhoto": false
  },
  {
    "id": "EBS23DWSC",
    "name": "Faulkner Stationary Sofa",
    "brand": "Best Home Furnishings",
    "category": "living-room",
    "description": "A three-seat sofa with turned wood legs and loose back cushions. The photo shows a patterned fabric. The showroom sofa is upholstered in Sapphire.",
    "specifications": {
      "Frame finish": "Dark walnut",
      "Tagged upholstery": "Sapphire · 28652B",
      "Item type": "Sofa"
    },
    "images": [
      "/images/products/faulkner-room.webp",
      "/images/products/faulkner-sofa.webp"
    ],
    "source": "https://appsupport.besthf.com/best/Furniture/Design-Collections/Erin-and-Ben/FAULKNER-SOFA",
    "stagedPhoto": true
  },
  {
    "id": "CB-REVERE-FIRM",
    "name": "Revere Two-Sided Firm",
    "brand": "Capital Bedding",
    "category": "mattresses",
    "description": "A firm, flippable mattress with sleeping surfaces on both sides. The store sheet lists sizes from Twin through California King.",
    "specifications": {
      "Feel": "Firm",
      "Construction": "Two-sided"
    },
    "images": [
      "/images/products/revere-firm.webp"
    ],
    "source": "https://www.furnitureandmattressgalleries.com/products/capbeds/reverefirmcalking.html",
    "stagedPhoto": false,
    "storeReference": true
  },
  {
    "id": "T979-3",
    "name": "Foyland Two-Tone End Table",
    "brand": "Ashley",
    "category": "coffee-tables",
    "description": "A gray-brown top sits above a black base with an open shelf for books and a drawer for smaller items. The room photo shows the table beside a bed.",
    "specifications": {
      "Dimensions": "21″ W × 24″ D × 25″ H",
      "Storage": "One drawer and one open shelf"
    },
    "images": [
      "/images/products/foy-0.webp",
      "/images/products/foy-1.webp"
    ],
    "source": "https://store.ashley.sa/products/foyland-end-table",
    "stagedPhoto": true
  },
  {
    "id": "500104181-1050",
    "name": "Perfect Sleeper Cobalt Calm Extra Firm",
    "brand": "Serta",
    "category": "mattresses",
    "description": "A 12-inch tight-top mattress with individually wrapped coils arranged in three support zones. Gel memory foam sits beneath the quilted cooling cover.",
    "specifications": {
      "Size for this item number": "Queen",
      "Comfort level": "Extra firm",
      "Profile": "12 inches",
      "Size": "Queen",
      "Feel": "Extra firm"
    },
    "images": [
      "/images/products/cobalt-1.webp",
      "/images/products/cobalt-0.webp",
      "/images/products/cobalt-2.webp",
      "/images/products/cobalt-3.webp"
    ],
    "source": "https://sleepcenter.net/products/serta-perfect-sleeper-cobalt-calm-extra-firm",
    "stagedPhoto": false
  },
  {
    "id": "B615",
    "name": "Lyncott King Bedroom Collection",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "A sling-style upholstered headboard softens the clean lines of the brown frame. The room photo shows the king bed dressed with pillows and a throw.",
    "images": [
      "/images/products/B615-bedroom-0.webp",
      "/images/products/B615-bedroom-1.webp",
      "/images/products/B615-bedroom-4.webp"
    ],
    "specifications": {
      "Inventory size": "King",
      "Showroom set": "Call to confirm the bed configuration and accompanying pieces.",
      "Size": "King",
      "Item type": "Bedroom set"
    },
    "source": "https://ornatehome.com/products/lyncott-brown-king-upholstered-bed",
    "stagedPhoto": true,
    "collectionReference": true
  },
  {
    "id": "PCB948",
    "name": "Bruchandi Queen Bedroom Collection",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "An ornate carved-look surround frames gray button-tufted panels on the headboard and footboard. The antique white finish picks out the scrollwork.",
    "images": [
      "/images/products/PCB948-bedroom-0.webp",
      "/images/products/PCB948-bedroom-1.webp",
      "/images/products/PCB948-bedroom-4.webp"
    ],
    "specifications": {
      "Inventory size": "Queen",
      "Showroom set": "Call to confirm the bed configuration and accompanying pieces.",
      "Size": "Queen",
      "Item type": "Bedroom set"
    },
    "source": "https://www.lunafurn.com/products/bruchandi-antique-white-queen-upholstered-panel-bed-pcb948b2-ashley",
    "stagedPhoto": true,
    "collectionReference": true
  },
  {
    "id": "PCB1170",
    "name": "Makidern Queen Bedroom Collection",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "The tan finish highlights a pine-grain pattern. The storage configuration shown has drawers in the footboard and side rail.",
    "images": [
      "/images/products/PCB1170-bedroom-16.webp",
      "/images/products/PCB1170-bedroom-9.webp",
      "/images/products/PCB1170-bedroom-10.webp",
      "/images/products/PCB1170-bedroom-17.webp"
    ],
    "specifications": {
      "Inventory size": "Queen",
      "Showroom set": "Call to confirm the bed configuration and accompanying pieces.",
      "Size": "Queen",
      "Item type": "Bedroom set"
    },
    "source": "https://ornatehome.com/products/makidern-tan-queen-panel-storage-bed-dresser-and-mirror-pcb1170b5-ashley-furniture",
    "stagedPhoto": true,
    "collectionReference": true
  },
  {
    "id": "PCB823",
    "name": "Rowlenstown Queen Bedroom Collection",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "Tall turned posts frame the upholstered headboard. The antique white finish carries through to the paneled footboard.",
    "images": [
      "/images/products/PCB823-bedroom-15.webp",
      "/images/products/PCB823-bedroom-9.webp",
      "/images/products/PCB823-bedroom-10.webp"
    ],
    "specifications": {
      "Inventory size": "Queen",
      "Showroom set": "Call to confirm the bed configuration and accompanying pieces.",
      "Size": "Queen",
      "Item type": "Bedroom set"
    },
    "source": "https://ornatehome.com/products/rowlenstown-antique-white-queen-poster-bed-dresser-and-mirror-pcb823b3-ashley-furniture",
    "stagedPhoto": true,
    "collectionReference": true
  },
  {
    "id": "PCB2260",
    "name": "Rusticott Queen Bedroom Collection",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "A deep brown hickory-grain look runs across the headboard panels and low footboard. The close-up views show the panel construction and profile.",
    "images": [
      "/images/products/PCB2260-bedroom-0.webp",
      "/images/products/PCB2260-bedroom-2.webp",
      "/images/products/PCB2260-bedroom-4.webp"
    ],
    "specifications": {
      "Inventory size": "Queen",
      "Showroom set": "Call to confirm the bed configuration and accompanying pieces.",
      "Size": "Queen",
      "Item type": "Bedroom set"
    },
    "source": "https://ornatehome.com/products/rusticott-brown-queen-panel-bed-pcb2260b2-ashley",
    "stagedPhoto": false,
    "collectionReference": true
  },
  {
    "id": "B211",
    "name": "Drystan Full Bedroom Collection",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "A slatted headboard with a reading light gives this full bed an industrial look. The weathered finish mixes brown, charcoal and muted teal tones.",
    "images": [
      "/images/products/B211-bedroom-0.webp",
      "/images/products/B211-bedroom-4.webp",
      "/images/products/B211-bedroom-1.webp",
      "/images/products/B211-bedroom-5.webp"
    ],
    "specifications": {
      "Inventory size": "Full",
      "Showroom set": "Call to confirm the bed configuration and accompanying pieces.",
      "Size": "Full",
      "Item type": "Bedroom set"
    },
    "source": "https://ornatehome.com/products/drystan-multi-tone-full-panel-bed",
    "stagedPhoto": false,
    "collectionReference": true
  },
  {
    "id": "B219-31",
    "name": "Bittersweet Light Brown Dresser",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "A broad dresser with a replicated pine-grain finish, shaped base and antiqued brass-tone pulls.",
    "images": [
      "/images/products/B219-31-bedroom-0.webp"
    ],
    "specifications": {
      "Dimensions": "63″ W × 16″ D × 34″ H"
    },
    "source": "https://tods-affordable-furniture.myshopify.com/products/bittersweet-b219-31-light-brown-dresser",
    "stagedPhoto": false
  },
  {
    "id": "B219-92",
    "name": "Bittersweet Two-Drawer Nightstand",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "Two drawers keep bedside essentials close at hand. Its light brown pine-grain finish and bail pulls coordinate with the Bittersweet dresser.",
    "images": [
      "/images/products/B219-92-bedroom-1.webp",
      "/images/products/B219-92-bedroom-0.webp",
      "/images/products/B219-92-bedroom-2.webp"
    ],
    "specifications": {
      "Dimensions": "25″ W × 16″ D × 24″ H"
    },
    "source": "https://www.fendons.com/products/bittersweet-traditional-replicated-pine-2-drawer-nightstand",
    "stagedPhoto": true
  },
  {
    "id": "B394-31",
    "name": "Kordasky Six-Drawer Dresser",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "Six drawers sit in two columns beneath a wide top. A dove gray finish and antiqued bronze-tone pulls accent the drawer fronts.",
    "images": [
      "/images/products/B394-31-bedroom-0.webp",
      "/images/products/B394-31-bedroom-1.webp"
    ],
    "specifications": {
      "Dimensions": "58″ W × 16″ D × 33″ H"
    },
    "source": "https://store.ashley.sa/products/dresser-3",
    "stagedPhoto": false
  },
  {
    "id": "B394-92",
    "name": "Kordasky Two-Drawer Nightstand",
    "category": "bedroom",
    "brand": "Ashley",
    "description": "A dove gray bedside cabinet with two drawers, curved bail pulls and a molded base. It pairs with the Kordasky dresser.",
    "images": [
      "/images/products/b394-92-detail-0.webp",
      "/images/products/b394-92-detail-1.webp"
    ],
    "specifications": {
      "Storage": "Two drawers"
    },
    "source": "https://istylefurniture.com/product/ashley-bedroom-kordasky-nightstand-b394-92",
    "stagedPhoto": false,
    "imageSource": "https://istylenew.gumlet.io/images/products/b394-92-angle-clsd-sw-p1-ko.jpg?max=1400"
  },
  {
    "id": "610284",
    "category": "living-room",
    "name": "Brentwood Dark Charcoal Reclining Sofa",
    "description": "Two manually reclining end seats flank a center seat. Dark charcoal upholstery, attached cushions and straight track arms give the sofa a clean profile.",
    "brand": "Coaster",
    "images": [
      "/images/products/610284-catalog-0.webp",
      "/images/products/610284-catalog-1.webp"
    ],
    "source": "https://ornatehome.com/products/brentwood-dark-charcoal-reclining-sofa",
    "specifications": {
      "Dimensions": "80.25″ W × 36.5″ D × 39.25″ H",
      "Item type": "Sofa",
      "Showroom color": "Black",
      "Motion": "Reclining"
    },
    "imageSource": "https://cdn.shopify.com/s/files/1/0572/8534/5467/files/Brentwood-Dark-Charcoal-Reclining-Sofa-Ornate-Home-51222373925111.jpg?v=1759810927"
  },
  {
    "id": "610285",
    "category": "living-room",
    "name": "Brentwood Dark Charcoal Reclining Loveseat",
    "description": "Two reclining seats share a storage console with two cupholders. The charcoal upholstery and track arms match the Brentwood sofa.",
    "brand": "Coaster",
    "images": [
      "/images/products/610285-catalog-0.webp",
      "/images/products/610285-catalog-1.webp"
    ],
    "source": "https://ornatehome.com/products/brentwood-dark-charcoal-reclining-loveseat",
    "specifications": {
      "Dimensions": "71.25″ W × 36.5″ D × 39.25″ H",
      "Item type": "Loveseat",
      "Showroom color": "Black",
      "Motion": "Reclining"
    },
    "imageSource": "https://cdn.shopify.com/s/files/1/0572/8534/5467/files/Brentwood-Dark-Charcoal-Reclining-Loveseat-Ornate-Home-51222379397367.jpg?v=1750384728"
  },
  {
    "id": "700345",
    "category": "coffee-tables",
    "name": "Chenay Black Oak Three-Piece Table Set",
    "description": "One rectangular coffee table and two square end tables share a black oak finish. A lower shelf on each piece leaves the tabletop free.",
    "brand": "Coaster",
    "images": [
      "/images/products/700345-catalog-0.webp",
      "/images/products/700345-catalog-1.webp"
    ],
    "source": "https://ornatehome.com/products/chenay-black-oak-3pc-table-set",
    "specifications": {
      "Coffee table": "47.25″ W × 23.5″ D × 17″ H",
      "End tables": "23.5″ W × 23.5″ D × 20.25″ H",
      "Item type": "Cocktail set",
      "Showroom color": "Black"
    },
    "imageSource": "https://cdn.shopify.com/s/files/1/0572/8534/5467/products/Chenay-Black-Oak-3pc-Table-Set-Ornate-Home-30702801092855.jpg?v=1750525552"
  },
  {
    "id": "930275",
    "category": "coffee-tables",
    "name": "Clower Light Oak Sofa Side Table",
    "description": "The light oak top extends over the open side of the C-shaped base, bringing a book or drink within reach of a sofa arm.",
    "brand": "Coaster",
    "images": [
      "/images/products/930275-catalog-0.webp",
      "/images/products/930275-catalog-1.webp"
    ],
    "source": "https://ornatehome.com/products/clower-light-oak-engineered-wood-c-shaped-sofa-side-table-930275-coaster",
    "specifications": {
      "Dimensions": "15.75″ W × 11.5″ D × 23.5″ H",
      "Item type": "Side table",
      "Showroom color": "Light Oak"
    },
    "imageSource": "https://cdn.shopify.com/s/files/1/0572/8534/5467/files/Clower-Light-Oak-Engineered-Wood-C-Shaped-Sofa-Side-Table-Ornate-Home-53350780535031.jpg?v=1763662123"
  },
  {
    "id": "1790312",
    "category": "recliners",
    "name": "Aureta Charcoal Power Lift Recliner",
    "description": "A charcoal upholstered lift chair with powered positioning.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-1790312-view-0.webp",
      "/images/products/ashley-1790312-view-1.webp",
      "/images/products/ashley-1790312-view-2.webp",
      "/images/products/ashley-1790312-view-3.webp"
    ],
    "source": "https://ornatehome.com/products/aureta-charcoal-power-lift-recliner",
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/17903-12-ANGLE-CLSD-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Lift chair",
      "Motion": "Power"
    }
  },
  {
    "id": "2820186",
    "category": "living-room",
    "name": "Alphons Putty Manual Reclining Loveseat",
    "description": "A coordinating two-seat loveseat with pull-tab recline.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-2820186-view-0.webp"
    ],
    "source": "https://ornatehome.com/products/alphons-manual-reclining-loveseat",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/28201-86.jpg",
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Gray",
      "Motion": "Reclining"
    }
  },
  {
    "id": "2820188",
    "category": "living-room",
    "name": "Alphons Putty Manual Reclining Sofa",
    "description": "Pull-tab reclining seats in neutral Putty upholstery.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-2820188-view-0.webp",
      "/images/products/ashley-2820188-view-1.webp"
    ],
    "source": "https://ornatehome.com/products/alphons-manual-reclining-sofa",
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/28201-88-ANGLE-CLSD-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Gray",
      "Motion": "Reclining"
    }
  },
  {
    "id": "3660215",
    "category": "living-room",
    "name": "Fyne-Dyme Shadow Power Reclining Sofa",
    "description": "Power reclining seating in Shadow with a matching console loveseat.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-3660215-view-0.webp"
    ],
    "source": "https://ornatehome.com/products/fyne-dyme-shadow-power-reclining-sofa",
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/36602-15-ANGLE-CLSD-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Power"
    }
  },
  {
    "id": "3660218",
    "category": "living-room",
    "name": "Fyne-Dyme Shadow Power Reclining Loveseat",
    "description": "Two reclining seats flank a center console.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-3660218-view-0.webp"
    ],
    "source": "https://ornatehome.com/products/fyne-dyme-shadow-power-reclining-loveseat-with-console",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/36602-18.jpg",
    "specifications": {
      "Item type": "Loveseat",
      "Motion": "Power"
    }
  },
  {
    "id": "3990488",
    "category": "living-room",
    "name": "Stoneland Chocolate Reclining Sofa",
    "description": "A manual reclining sofa in padded chocolate faux leather.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-3990488-view-0.webp"
    ],
    "source": "https://ornatehome.com/products/stoneland-chocolate-reclining-sofa",
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/39904-88-ANGLE-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Chocolate",
      "Motion": "Reclining"
    }
  },
  {
    "id": "3990496",
    "category": "living-room",
    "name": "Stoneland Chocolate Power Reclining Loveseat",
    "description": "A chocolate power reclining loveseat with a center console.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-3990496-view-0.webp",
      "/images/products/ashley-3990496-view-1.webp",
      "/images/products/ashley-3990496-view-2.webp"
    ],
    "source": "https://ornatehome.com/products/stoneland-chocolate-power-reclining-loveseat-w-console",
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/39904-96-ANGLE-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Chocolate",
      "Motion": "Reclining"
    }
  },
  {
    "id": "4660425",
    "category": "recliners",
    "name": "Man Fort Dusk Manual Recliner",
    "description": "Waterfall back cushioning and a padded footrest in Dusk upholstery.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-4660425-view-0.webp",
      "/images/products/ashley-4660425-view-1.webp"
    ],
    "source": "https://ornatehome.com/products/man-fort-manual-recliner",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/46604-25.jpg",
    "specifications": {
      "Item type": "Recliner",
      "Motion": "Manual"
    }
  },
  {
    "id": "4890238",
    "category": "living-room",
    "name": "Parklynn Desert Sofa",
    "description": "A stationary sofa in the collection’s Desert upholstery.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-4890238-view-0.webp",
      "/images/products/ashley-4890238-view-1.webp"
    ],
    "source": "https://ornatehome.com/products/parklynn-desert-sofa",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/48902-38.jpg",
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Stationary"
    }
  },
  {
    "id": "6070313",
    "category": "recliners",
    "name": "Wolfridge Brindle Power Recliner",
    "description": "A matching power recliner with armrest storage in the Brindle finish.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-6070313-view-0.webp",
      "/images/products/ashley-6070313-view-1.webp",
      "/images/products/ashley-6070313-view-2.webp"
    ],
    "source": "https://ornatehome.com/products/wolfridge-brindle-power-recliner",
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/60703-13-ANGLE-CLSD-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Brindle",
      "Motion": "Power"
    }
  },
  {
    "id": "6070315",
    "category": "living-room",
    "name": "Wolfridge Brindle Power Reclining Sofa",
    "description": "Powered reclining seats and storage in the arms, in the Brindle finish.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-6070315-view-0.webp"
    ],
    "source": "https://ornatehome.com/products/wolfridge-brindle-power-reclining-sofa",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/60703-15.jpg",
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Brindle",
      "Motion": "Power"
    }
  },
  {
    "id": "6070318",
    "category": "living-room",
    "name": "Wolfridge Brindle Power Reclining Loveseat",
    "description": "Coordinating Brindle seating with power recline and arm storage.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-6070318-view-0.webp"
    ],
    "source": "https://ornatehome.com/products/wolfridge-brindle-power-reclining-loveseat",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/60703-18.jpg",
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Brindle",
      "Motion": "Power"
    }
  },
  {
    "id": "6390912",
    "category": "recliners",
    "name": "Strawbill Shadow Power Lift Recliner",
    "description": "Power controls recline the chair and raise the seat to help with standing.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-6390912-view-0.webp",
      "/images/products/ashley-6390912-view-1.webp",
      "/images/products/ashley-6390912-view-2.webp",
      "/images/products/ashley-6390912-view-3.webp"
    ],
    "source": "https://ornatehome.com/products/strawbill-shadow-power-lift-recliner",
    "stagedPhoto": true,
    "imageSource": "https://linqcdn.avbportal.com/documents/10b64cd5-3c6f-4cee-821b-55d58d20af92.pdf",
    "specifications": {
      "Item type": "Lift chair",
      "Motion": "Power"
    }
  },
  {
    "id": "PCD609-225",
    "category": "dining",
    "name": "Tameride Five-Piece Dining Set",
    "description": "A brown rectangular dining table and four coordinating chairs. The tabletop measures 48 by 37 inches.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-PCD609-225-view-0.webp",
      "/images/products/ashley-PCD609-225-view-1.webp"
    ],
    "source": "https://ornatehome.com/products/tameride-brown-dining-room-table-set-5-cn-pcd609-225-ashley",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/D609-225.jpg",
    "specifications": {
      "Tabletop": "48″ × 37″",
      "Included": "Table and four chairs"
    }
  },
  {
    "id": "U4380998",
    "category": "recliners",
    "name": "Leesworth Ocean Power Rocker Recliner",
    "description": "An Ocean blue rocker recliner with powered adjustment.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-U4380998-view-0.webp",
      "/images/products/ashley-U4380998-view-1.webp",
      "/images/products/ashley-U4380998-view-2.webp"
    ],
    "source": "https://ornatehome.com/products/leesworth-ocean-power-recliner",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/U43809-98-CLSD.jpg",
    "specifications": {
      "Item type": "Recliner",
      "Motion": "Power"
    }
  },
  {
    "id": "PC6530725",
    "category": "recliners",
    "name": "Status Check Shadow Rocker Recliner",
    "description": "A 44-inch-wide rocker with a high padded back and a manual reclining seat. Allow 12 inches behind the chair for reclining.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-65307-25-clsd-4x3-crop.webp",
      "/images/products/ashley-65307-25-angle-clsd-sw-p1-ko.webp",
      "/images/products/ashley-65307-25-angle-open-sw-p1-ko.webp",
      "/images/products/ashley-65307-25-head-on-sw-p1-ko.webp"
    ],
    "source": "https://ornatehome.com/products/status-check-shadow-recliner",
    "imageSource": "https://cdn.ashley.com/assets/65307-25-CLSD-4X3-CROP.jpg",
    "specifications": {
      "Dimensions": "44″ W × 43″ D × 42″ H",
      "Seat dimensions": "23″ deep × 21″ high",
      "Fully reclined length": "71″",
      "Finish": "Shadow",
      "Item type": "Recliner",
      "Motion": "Manual"
    }
  },
  {
    "id": "T814-3",
    "category": "coffee-tables",
    "name": "Havalance Two-Tone End Table",
    "description": "A weathered gray top contrasts with a distressed white base.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-T814-3-view-0.webp",
      "/images/products/ashley-T814-3-view-1.webp"
    ],
    "source": "https://ornatehome.com/products/havalance-end-table",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/T814-3-10X8-CROP.jpg",
    "specifications": {
      "Item type": "End table"
    }
  },
  {
    "id": "T402-13",
    "category": "coffee-tables",
    "name": "Landocken Three-Piece Table Set",
    "description": "A coffee table and two end tables with warm wood-tone tops and slate blue frames.",
    "brand": "Ashley",
    "images": [
      "/images/products/ashley-T402-13-view-0.webp",
      "/images/products/ashley-T402-13-view-1.webp"
    ],
    "source": "https://ornatehome.com/products/landocken-brown-blue-table-set-of-3",
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/T402-13.jpg",
    "specifications": {
      "Item type": "Cocktail set"
    }
  },
  {
    "id": "9860588",
    "category": "living-room",
    "name": "Tulen Chocolate Reclining Sofa",
    "brand": "Ashley",
    "description": "Plush chocolate upholstery, three divided back cushions and manual reclining end seats.",
    "source": "https://sutherlands.com/products/item/7012503/signature-design-by-ashley-chocolate-tulen-reclining-sofa",
    "images": [
      "/images/products/ashley-9860588-view-0.webp",
      "/images/products/ashley-9860588-view-1.webp"
    ],
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/98605-88-10X8-CROP.jpg",
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Chocolate",
      "Motion": "Reclining"
    }
  },
  {
    "id": "T188-13",
    "category": "coffee-tables",
    "name": "Caitbrook Three-Piece Table Set",
    "brand": "Ashley",
    "description": "A round coffee table and two matching end tables with dark legs and open lower shelves.",
    "source": "https://www.ashleyfurniture.com/p/caitbrook_table_set_of_3/T188-13.html",
    "images": [
      "/images/products/ashley-T188-13-view-0.webp",
      "/images/products/ashley-T188-13-view-1.webp"
    ],
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/T188-13-10X8-CROP.jpg",
    "specifications": {
      "Item type": "Cocktail set"
    }
  },
  {
    "id": "T755-3",
    "category": "coffee-tables",
    "name": "Fregine Whitewash End Table",
    "brand": "Ashley",
    "description": "A square farmhouse-style table with a planked top and an open shelf beneath.",
    "source": "https://store.ashley.sa/products/rectangular-end-table-1",
    "images": [
      "/images/products/ashley-T755-3-view-0.webp",
      "/images/products/ashley-T755-3-view-1.webp"
    ],
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/T755-3.jpg",
    "specifications": {
      "Item type": "End table"
    }
  },
  {
    "id": "D546-23",
    "category": "dining",
    "name": "Valebeck Round Counter-Height Table & Four Stools",
    "brand": "Ashley",
    "description": "A 48-inch round brown tabletop sits on a black pedestal. Premier’s inventory lists four stools with this table. The photos show the table.",
    "source": "https://linqcdn.avbportal.com/documents/669ad41f-6298-445b-ac38-f8e34cffa397.pdf",
    "images": [
      "/images/products/ashley-D546-23-view-0.webp",
      "/images/products/ashley-D546-23-view-1.webp",
      "/images/products/ashley-D546-23-view-2.webp"
    ],
    "stagedPhoto": true,
    "imageSource": "https://cdn.ashley.com/assets/D546-23T-23B.jpg",
    "specifications": {
      "Tabletop": "48″ round",
      "Included": "Table and four stools"
    }
  },
  {
    "id": "5420388",
    "category": "living-room",
    "name": "Next-Gen Gaucho Putty Reclining Sofa",
    "brand": "Ashley",
    "description": "A manual reclining sofa with wide cushioned arms in Putty upholstery.",
    "source": "https://www.ashleyfurniture.com/p/next-gen_gaucho_reclining_sofa/5420388.html",
    "images": [
      "/images/products/ashley-5420388-view-0.webp",
      "/images/products/ashley-5420388-view-1.webp"
    ],
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/54203-88-ANGLE-CLSD-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Reclining"
    }
  },
  {
    "id": "5420394",
    "category": "living-room",
    "name": "Next-Gen Gaucho Putty Reclining Loveseat",
    "brand": "Ashley",
    "description": "Two manual reclining seats flank a console with storage and cupholders.",
    "source": "https://www.ashleyfurniture.com/p/next-gen_gaucho_reclining_loveseat_with_console/5420394.html",
    "images": [
      "/images/products/ashley-5420394-view-0.webp",
      "/images/products/ashley-5420394-view-1.webp"
    ],
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/54203-94-ANGLE-CLSD-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Loveseat",
      "Motion": "Reclining"
    }
  },
  {
    "id": "U1170088",
    "category": "living-room",
    "name": "Danemere Manual Leather Reclining Sofa",
    "brand": "Ashley",
    "description": "A three-seat sofa with manual reclining end seats and leather on the seating surfaces.",
    "source": "https://www.ashleyfurniture.com/p/danemere_reclining_sofa/U1170088.html",
    "images": [
      "/images/products/ashley-U1170088-view-0.webp",
      "/images/products/ashley-U1170088-view-1.webp"
    ],
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/U11700-88-ANGLE-CLSD-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Black",
      "Motion": "Reclining"
    }
  },
  {
    "id": "U1170094",
    "category": "living-room",
    "name": "Danemere Manual Leather Reclining Loveseat",
    "brand": "Ashley",
    "description": "Two manual reclining seats share a center console and cupholders.",
    "source": "https://www.ashleyfurniture.com/p/danemere_reclining_loveseat_with_console/U1170094.html",
    "images": [
      "/images/products/ashley-U1170094-view-0.webp",
      "/images/products/ashley-U1170094-view-1.webp"
    ],
    "stagedPhoto": false,
    "imageSource": "https://cdn.ashley.com/assets/U11700-94-ANGLE-CLSD-SW-P1-KO.jpg",
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Black",
      "Motion": "Reclining"
    }
  },
  {
    "id": "1211",
    "name": "Westport Cement Lay-Flat Reclining Sofa",
    "category": "living-room",
    "brand": "Catnapper",
    "description": "An 85-inch sofa with padded arms and plaid accent pillows. The seats recline to a lay-flat position.",
    "images": [
      "/images/products/catnapper-westport-cement-set.webp",
      "/images/products/catnapper-westport-cement-sofa.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Cement",
      "Motion": "Reclining"
    }
  },
  {
    "id": "1212",
    "name": "Westport Cement Lay-Flat Reclining Loveseat",
    "category": "living-room",
    "brand": "Catnapper",
    "description": "The 61-inch loveseat pairs with the Westport sofa in Cement upholstery.",
    "images": [
      "/images/products/catnapper-westport-cement-set.webp",
      "/images/products/catnapper-westport-cement-loveseat.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Cement",
      "Motion": "Reclining"
    }
  },
  {
    "id": "193",
    "name": "Abraxas Power Modular Sectional Collection",
    "category": "living-room",
    "brand": "Catnapper",
    "description": "A modular collection with wide arms, console storage options and power reclining components. The room scene shows one configuration. Ask the showroom which modules accompany this piece.",
    "images": [
      "/images/products/catnapper-abraxas-room.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Sectional",
      "Motion": "Power / reclining"
    }
  },
  {
    "id": "2401",
    "name": "Reyes Portabella Lay-Flat Reclining Sofa",
    "category": "living-room",
    "brand": "Catnapper",
    "description": "Three padded back cushions and broad arms frame the reclining seats. The showroom fabric reference is Portabella 2792-26.",
    "images": [
      "/images/products/catnapper-reyes-room.webp",
      "/images/products/catnapper-reyes-sofa.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Portabella",
      "Motion": "Reclining"
    }
  },
  {
    "id": "4659",
    "name": "Cloud Nine Camouflage Chaise Rocker Recliner",
    "category": "recliners",
    "brand": "Catnapper",
    "description": "An oversized rocker with an extended ottoman in Mossy Oak New Break-Up camouflage. Measures 46″ wide, 42″ deep and 45″ high.",
    "images": [
      "/images/products/catnapper-cloud-nine.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Camo",
      "Motion": "Manual"
    }
  },
  {
    "id": "33162",
    "name": "Beckley Steel Rocker Recliner",
    "category": "recliners",
    "brand": "Catnapper",
    "description": "A pub-back rocker with two cupholders.",
    "images": [
      "/images/products/catnapper-beckley-colors.webp",
      "/images/products/catnapper-beckley-steel-swatch.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Steel",
      "Motion": "Manual"
    }
  },
  {
    "id": "47742",
    "name": "Brody Slate Rocker Recliner",
    "category": "recliners",
    "brand": "Catnapper",
    "description": "A chenille rocker with a generously padded back. Shown in Slate fabric 1506-18.",
    "images": [
      "/images/products/catnapper-brody-colors.webp",
      "/images/products/catnapper-brody-slate-swatch.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Recliner",
      "Motion": "Manual"
    }
  },
  {
    "id": "4825",
    "name": "Soother Chocolate Power Lift Recliner",
    "category": "recliners",
    "brand": "Catnapper",
    "description": "A power lift chair with heat, massage and a waterfall back.",
    "images": [
      "/images/products/catnapper-soother-colors.webp",
      "/images/products/catnapper-soother-chocolate-swatch.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Lift chair",
      "Showroom color": "Chocolate",
      "Motion": "Power"
    }
  },
  {
    "id": "4861",
    "name": "Oliver Dusk Dual-Motor Lift Recliner",
    "category": "recliners",
    "brand": "Catnapper",
    "description": "A dual-motor lift recliner with an extended ottoman.",
    "images": [
      "/images/products/catnapper-oliver-colors.webp",
      "/images/products/catnapper-oliver-dusk-swatch.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Lift chair",
      "Showroom color": "Dusk",
      "Motion": "Power"
    }
  },
  {
    "id": "4891",
    "name": "Madison Power Lift Recliner",
    "category": "recliners",
    "brand": "Catnapper",
    "description": "A tufted lift chair with rolled arms, heat and massage. The manufacturer shows Chocolate and Walnut. Call for the available showroom finish.",
    "images": [
      "/images/products/catnapper-madison-colors.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Lift chair",
      "Motion": "Power"
    }
  },
  {
    "id": "4765",
    "name": "Daly Chateau Recliner",
    "category": "recliners",
    "brand": "Catnapper",
    "description": "Pillow-soft chaise seating in Chateau polyester, fabric 1622-29.",
    "images": [
      "/images/products/catnapper-daly-upholstery.webp",
      "/images/products/catnapper-daly-chateau-swatch.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Chateau",
      "Motion": "Manual"
    }
  },
  {
    "id": "4765-28",
    "name": "Daly Cobblestone Recliner",
    "category": "recliners",
    "brand": "Catnapper",
    "description": "Cobblestone upholstery, fabric 1622-28, with a cushioned chaise seat.",
    "images": [
      "/images/products/catnapper-daly-cobblestone-swatch.webp",
      "/images/products/catnapper-daly-upholstery.webp"
    ],
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Cobblestone",
      "Motion": "Manual"
    }
  },
  {
    "id": "500000191-1050",
    "brand": "Serta",
    "category": "mattresses",
    "name": "Aspen Firm · Queen",
    "description": "A firm hybrid queen mattress with a smooth top and a 12½-inch profile.",
    "images": [
      "/images/products/500000191-1050-detail-0.webp"
    ],
    "source": "https://www.godwinsfurniture.com/shop-mattresses/mattresses/serta-perfect-sleeper-x-aspen-firm-mattress/4009785752",
    "storeReference": false,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Firm"
    },
    "imageSource": "https://cdn.knorrweb.com/serta/800x800/pf_SiNGwbiUcS_yyg0rtqgxnya6dqy6hng.webp"
  },
  {
    "id": "500100491-1050",
    "brand": "Serta",
    "category": "mattresses",
    "name": "Knox Firm · Queen",
    "description": "The Knox pairs a firm hybrid support system with a quilted tight top. The manufacturer lists a 13½-inch profile.",
    "images": [
      "/images/products/500100491-1050-detail-0.webp"
    ],
    "source": "https://www.kubins.com/product/serta-perfectsleeper-x-knox-135-hybrid-firm-quilted-tight-top-queen-mattress-500100491-10c-2329215",
    "storeReference": false,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Firm"
    },
    "imageSource": "https://linqcdn.avbportal.com/images/816a793f-4d4e-471f-8283-aa159b54235d.jpg"
  },
  {
    "id": "500781722-1060",
    "brand": "Serta",
    "category": "mattresses",
    "name": "Brookton Plush · King",
    "description": "Brookton Plush from Serta in King size.",
    "images": [
      "/images/products/500781722-1060-supplier.webp"
    ],
    "source": "https://profitmattress.com/products/serta-mattresses-king-500781722-1060",
    "storeReference": false,
    "specifications": {
      "Size": "King",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://profitmattress.com/cdn/shop/files/607712_4.jpg?v=1700584615"
  },
  {
    "id": "500786131-1060",
    "brand": "Serta",
    "category": "mattresses",
    "name": "Chamblee Firm · King",
    "description": "Chamblee Firm from Serta in King size.",
    "images": [
      "/images/products/500786131-1060-supplier.webp"
    ],
    "source": "https://www.skerosfurniture.com/products/serta-mattresses-king-500786131-1060",
    "storeReference": false,
    "specifications": {
      "Size": "King",
      "Item type": "Mattress",
      "Feel": "Firm"
    },
    "imageSource": "https://www.skerosfurniture.com/cdn/shop/files/607738_1.jpg?v=1685288886"
  },
  {
    "id": "FS",
    "brand": "America’s Mattress",
    "category": "mattresses",
    "name": "Frankfort Springs Firm Pillow Top · Queen",
    "description": "Frankfort Springs Firm Pillow Top from America’s Mattress in Queen size.",
    "images": [],
    "source": "",
    "storeReference": true,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Firm"
    }
  },
  {
    "id": "GH",
    "brand": "Grand Bedding",
    "category": "mattresses",
    "name": "Grand Haven Plush · Queen",
    "description": "The Grand Haven has a plush comfort level. The catalog photo shows the manufacturer’s 12-inch Teddy Bear model.",
    "images": [
      "/images/products/gh-catalog.webp"
    ],
    "source": "https://grandbedding.com/product/grand-haven-12-plush-teddy-bear/",
    "storeReference": true,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://grandbedding.com/wp-content/uploads/2025/08/Grand-Haven-Plush-Teddy-Bear-Silo-1-1024x683.jpg"
  },
  {
    "id": "GP",
    "brand": "Grand Bedding",
    "category": "mattresses",
    "name": "Grand Prairie Ultra Plush · Queen",
    "description": "A pillow top gives the Grand Prairie its ultra-plush surface. The manufacturer lists a 15-inch profile.",
    "images": [
      "/images/products/gp-catalog.webp"
    ],
    "source": "https://grandbedding.com/product/grand-prairie-15-pillowtop/",
    "storeReference": true,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Ultra plush"
    },
    "imageSource": "https://grandbedding.com/wp-content/uploads/2025/08/Grand-Prairie-PT-Silo-1-1024x683.jpg"
  },
  {
    "id": "GPR",
    "brand": "Grand Bedding",
    "category": "mattresses",
    "name": "Grand Prairie Firm · Queen",
    "description": "This Grand Prairie model has a firm feel and a 14-inch profile.",
    "images": [
      "/images/products/gpr-catalog.webp"
    ],
    "source": "https://grandbedding.com/product/grand-prairie-14-firm/",
    "storeReference": true,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Firm"
    },
    "imageSource": "https://grandbedding.com/wp-content/uploads/2025/08/Grand-Prairie-Firm-Silo-1-1024x683.jpg"
  },
  {
    "id": "GV",
    "brand": "Grand Bedding",
    "category": "mattresses",
    "name": "Grand Vista Plush · Queen",
    "description": "The plush Grand Vista has a 15-inch profile. The maker’s photo shows the mattress cover and side panel.",
    "images": [
      "/images/products/gv-catalog.webp"
    ],
    "source": "https://grandbedding.com/product/grand-vista-15-plush/",
    "storeReference": true,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://grandbedding.com/wp-content/uploads/2025/08/Grand-Vista-Silo-1-1024x683.jpg"
  },
  {
    "id": "CE",
    "brand": "Capital Bedding",
    "category": "mattresses",
    "name": "Embrace Hybrid Euro Top · Queen",
    "description": "The Embrace combines a hybrid support system with a Euro top. Capital Bedding lists this model in its 5-Zone Balance line.",
    "images": [
      "/images/products/ce-catalog.webp"
    ],
    "source": "https://www.capitalbedding.net/capital-products",
    "storeReference": true,
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress"
    },
    "imageSource": "https://static.wixstatic.com/media/39d051_d224b5fae6f5470a875706d76939ecc3~mv2.jpg"
  },
  {
    "id": "LET",
    "brand": "Capital Bedding",
    "category": "mattresses",
    "name": "Limited Euro Top · Twin",
    "description": "Limited Euro Top from Capital Bedding in Twin size.",
    "images": [],
    "source": "",
    "storeReference": true,
    "specifications": {
      "Size": "Twin",
      "Item type": "Mattress"
    }
  },
  {
    "id": "LETF",
    "brand": "Capital Bedding",
    "category": "mattresses",
    "name": "Limited Euro Top · Full",
    "description": "Limited Euro Top from Capital Bedding in Full size.",
    "images": [],
    "source": "",
    "storeReference": true,
    "specifications": {
      "Size": "Full",
      "Item type": "Mattress"
    }
  },
  {
    "id": "SET",
    "brand": "Capital Bedding",
    "category": "mattresses",
    "name": "Select Euro Top · Twin",
    "description": "Select Euro Top from Capital Bedding in Twin size.",
    "images": [],
    "source": "",
    "storeReference": true,
    "specifications": {
      "Size": "Twin",
      "Item type": "Mattress"
    }
  },
  {
    "id": "789PP",
    "brand": "Southerland",
    "category": "mattresses",
    "name": "Pikes Plush · Twin",
    "description": "Pikes Plush from Southerland in Twin size.",
    "images": [
      "/images/products/pikes-catalog.webp"
    ],
    "source": "https://www.southerlandsleep.com/signature-hybrid/pikes",
    "storeReference": true,
    "specifications": {
      "Size": "Twin",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://www.southerlandsleep.com/application/files/7015/9156/2781/Pikes.png",
    "photoNote": "Manufacturer model photo. Mattress proportions vary by size."
  },
  {
    "id": "789PPL",
    "brand": "Southerland",
    "category": "mattresses",
    "name": "Pikes Plush · Twin XL",
    "description": "Pikes Plush from Southerland in Twin XL size.",
    "images": [
      "/images/products/pikes-catalog.webp"
    ],
    "source": "https://www.southerlandsleep.com/signature-hybrid/pikes",
    "storeReference": true,
    "specifications": {
      "Size": "Twin XL",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://www.southerlandsleep.com/application/files/7015/9156/2781/Pikes.png",
    "photoNote": "Manufacturer model photo. Mattress proportions vary by size."
  },
  {
    "id": "1528O",
    "brand": "Southerland",
    "category": "mattresses",
    "name": "Olympus Plush · Full",
    "description": "Olympus Plush from Southerland in Full size.",
    "images": [
      "/images/products/olympus-catalog.webp"
    ],
    "source": "https://www.southerlandsleep.com/signature-gel/olympus",
    "storeReference": true,
    "specifications": {
      "Size": "Full",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://www.southerlandsleep.com/application/files/5615/9156/2783/Olympus.png",
    "photoNote": "Manufacturer model photo. Mattress proportions vary by size."
  },
  {
    "id": "OXL",
    "brand": "Southerland",
    "category": "mattresses",
    "name": "Olympus Plush · Twin XL",
    "description": "Olympus Plush from Southerland in Twin XL size.",
    "images": [
      "/images/products/olympus-catalog.webp"
    ],
    "source": "https://www.southerlandsleep.com/signature-gel/olympus",
    "storeReference": true,
    "specifications": {
      "Size": "Twin XL",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://www.southerlandsleep.com/application/files/5615/9156/2783/Olympus.png",
    "photoNote": "Manufacturer model photo. Mattress proportions vary by size."
  },
  {
    "id": "MXL",
    "brand": "Southerland",
    "category": "mattresses",
    "name": "Mitchell Plush · Twin XL",
    "description": "Mitchell Plush from Southerland in Twin XL size.",
    "images": [
      "/images/products/mxl-supplier.webp"
    ],
    "source": "https://www.southerlandsleep.com/signature-gel/mitchell",
    "storeReference": true,
    "specifications": {
      "Size": "Twin XL",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://www.southerlandsleep.com/application/files/7015/9156/2784/Mitchell.png",
    "photoNote": "Manufacturer model photo. Mattress proportions vary by size."
  },
  {
    "id": "SBF",
    "brand": "Southerland",
    "category": "mattresses",
    "name": "Snowbird Firm · Twin",
    "description": "Snowbird Firm from Southerland in Twin size.",
    "images": [],
    "source": "",
    "storeReference": true,
    "specifications": {
      "Size": "Twin",
      "Item type": "Mattress",
      "Feel": "Firm"
    }
  },
  {
    "id": "GHPT",
    "brand": "Grand Bedding",
    "category": "mattresses",
    "name": "Grand Haven Plush · Twin",
    "description": "The Grand Haven has a plush comfort level. The catalog photo shows the manufacturer’s 12-inch Teddy Bear model.",
    "images": [
      "/images/products/gh-catalog.webp"
    ],
    "source": "https://grandbedding.com/product/grand-haven-12-plush-teddy-bear/",
    "storeReference": true,
    "specifications": {
      "Size": "Twin",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://grandbedding.com/wp-content/uploads/2025/08/Grand-Haven-Plush-Teddy-Bear-Silo-1-1024x683.jpg",
    "photoNote": "Manufacturer model photo. Mattress proportions vary by size."
  },
  {
    "id": "GHF",
    "brand": "Grand Bedding",
    "category": "mattresses",
    "name": "Grand Haven Plush · Full",
    "description": "The Grand Haven has a plush comfort level. The catalog photo shows the manufacturer’s 12-inch Teddy Bear model.",
    "images": [
      "/images/products/gh-catalog.webp"
    ],
    "source": "https://grandbedding.com/product/grand-haven-12-plush-teddy-bear/",
    "storeReference": true,
    "specifications": {
      "Size": "Full",
      "Item type": "Mattress",
      "Feel": "Plush"
    },
    "imageSource": "https://grandbedding.com/wp-content/uploads/2025/08/Grand-Haven-Plush-Teddy-Bear-Silo-1-1024x683.jpg",
    "photoNote": "Manufacturer model photo. Mattress proportions vary by size."
  },
  {
    "id": "D271-124",
    "category": "dining",
    "brand": "Ashley",
    "name": "Melenski Swivel Counter Stool",
    "description": "A curved wood back and swivel seat pair with a black steel frame. The stool measures 18¾ inches wide, 18 inches deep and 35¾ inches high.",
    "source": "https://www.atlantichome.net/product/signature-design-by-ashley-melenski-light-tan-black-counter-stool-d271-124-1167355",
    "images": [
      "/images/products/ashley-melenski-angle.webp",
      "/images/products/ashley-melenski-head-on.webp",
      "/images/products/ashley-melenski-side.webp",
      "/images/products/ashley-melenski-back.webp"
    ],
    "imageSource": "https://istylenew.gumlet.io/images/products/d271-124-angle-sw-p1-ko.jpg",
    "specifications": {
      "Item type": "Stools"
    }
  },
  {
    "id": "D284-224",
    "category": "dining",
    "brand": "Ashley",
    "name": "Odium Adjustable Counter Stool",
    "description": "The round seat turns to adjust its height. A curved back and circular footrest sit on the dark metal base. Photo shows two stools. Ask the showroom about quantity.",
    "source": "https://sutherlands.com/products/item/2930527/signature-design-by-ashley-odium-brown-adjustable-counter-height-bar-stool",
    "images": [
      "/images/products/ashley-odium-d284-224.webp"
    ],
    "imageSource": "https://cdn.ashley.com/assets/D284-224(2)-SW-P1-KO.jpg",
    "imageLabels": [
      "Two Odium adjustable counter stools in the manufacturer’s product photo"
    ],
    "specifications": {
      "Item type": "Stools"
    }
  },
  {
    "id": "3190125",
    "category": "recliners",
    "brand": "Ashley",
    "name": "Larkinhurst Rocker Recliner",
    "description": "Rolled arms and windowpane stitching frame the extra-padded back. The chair rocks when upright and reclines manually.",
    "source": "https://store.ashleyfurniture.ph/products/3190125-larkinhurst",
    "images": [
      "/images/products/ashley-larkinhurst-3190125.webp"
    ],
    "imageSource": "https://cdn.shopify.com/s/files/1/0753/3074/8702/files/31901-25-CLSD-SW_BIG.jpg?v=1793718030",
    "specifications": {
      "Dimensions": "43″ W × 40″ D × 40″ H",
      "Upholstery": "Faux leather",
      "Motion": "Manual rocker recliner",
      "Item type": "Recliner"
    }
  },
  {
    "id": "1081",
    "name": "Hollifield Chocolate Reclining Sofa",
    "brand": "Catnapper",
    "category": "living-room",
    "description": "An 89-inch sofa with ribbed Chocolate upholstery and reclining end seats.",
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageLabels": [
      "Hollifield reclining sofa in Chocolate",
      "Chocolate upholstery detail"
    ],
    "images": [
      "/images/products/catnapper-hollifield-chocolate-sofa.webp",
      "/images/products/catnapper-hollifield-chocolate-fabric.webp"
    ],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Chocolate",
      "Motion": "Reclining"
    }
  },
  {
    "id": "1082",
    "name": "Hollifield Chocolate Reclining Loveseat",
    "brand": "Catnapper",
    "category": "living-room",
    "description": "Deep seats and divided back cushions give this 66-inch reclining loveseat its rounded profile.",
    "source": "https://www.homecinemacenter.com/Hollifield-Reclining-Loveseat-Catnapper-1082-p/cat-1082.htm",
    "imageSource": "https://www.homecinemacenter.com/v/vspfiles/photos/CAT-1082-2.png",
    "imageLabels": [
      "Hollifield reclining loveseat in a furnished room",
      "Hollifield Chocolate upholstery swatch"
    ],
    "images": [
      "/images/products/1082-detail-0.webp",
      "/images/products/catnapper-hollifield-chocolate-fabric.webp"
    ],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Chocolate",
      "Motion": "Reclining",
      "Width": "66 inches"
    }
  },
  {
    "id": "1062",
    "name": "Tyler Reclining Loveseat",
    "brand": "Catnapper",
    "category": "living-room",
    "description": "A reclining loveseat from Catnapper’s Tyler collection. Ask about the showroom upholstery. The manufacturer’s room photo shows the loveseat on the right in Pewter.",
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "images": [
      "/images/products/catnapper-tyler-loveseat-room.webp",
      "/images/products/catnapper-1062-upholstery.webp"
    ],
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": true,
    "imageLabels": [
      "Tyler Reclining Loveseat in the manufacturer’s room setting",
      "Pewter upholstery as pictured"
    ],
    "specifications": {
      "Dimensions": "60″ W × 39″ D × 40″ H",
      "Item type": "Loveseat",
      "Motion": "Reclining"
    }
  },
  {
    "id": "1271",
    "name": "Tosh Reclining Sofa",
    "brand": "Catnapper",
    "category": "living-room",
    "description": "An 85-inch reclining sofa with pillow-pad seating and patterned accent pillows.",
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "images": [
      "/images/products/catnapper-tosh-sofa-room.webp",
      "/images/products/catnapper-1271-upholstery.webp"
    ],
    "stagedPhoto": true,
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageLabels": [
      "Tosh Reclining Sofa in the manufacturer’s room setting",
      "Pewter upholstery"
    ],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Reclining"
    }
  },
  {
    "id": "3279-03",
    "name": "Lewiston Cement Sofa",
    "brand": "Jackson Furniture",
    "category": "living-room",
    "description": "An 85-inch sofa in heathered Cement upholstery, with recessed arms and patterned accent pillows.",
    "images": [
      "/images/products/catnapper-inventory-3279-03.webp",
      "/images/products/catnapper-3279-03-upholstery.webp"
    ],
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": true,
    "imageLabels": [
      "Lewiston Cement Sofa in the manufacturer’s room setting",
      "Cement upholstery"
    ],
    "specifications": {
      "Fabric": "1928-18 Cement",
      "Item type": "Sofa",
      "Showroom color": "Cement",
      "Motion": "Stationary"
    }
  },
  {
    "id": "3345",
    "name": "Livingston Modular Sectional Collection",
    "brand": "Jackson Furniture",
    "category": "living-room",
    "description": "Rolled arms and herringbone chenille upholstery define the Livingston collection. The room photo shows a sectional configuration with an ottoman. Call to confirm the modules in the showroom.",
    "images": [
      "/images/products/catnapper-inventory-3345.webp"
    ],
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": true,
    "specifications": {
      "Item type": "Sectional",
      "Motion": "Stationary"
    }
  },
  {
    "id": "3241-11",
    "name": "Singletary Rocker Recliner",
    "brand": "Jackson Furniture",
    "category": "recliners",
    "description": "A 40-inch-wide rocker recliner with a cushioned back and padded arms. The manufacturer shows Nickel upholstery. Call to confirm the showroom fabric.",
    "images": [
      "/images/products/catnapper-inventory-3241-11.webp"
    ],
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": false,
    "specifications": {
      "Item type": "Recliner",
      "Motion": "Manual"
    }
  },
  {
    "id": "16505",
    "name": "Trifecta Smoke Swivel Glider Recliner",
    "brand": "Catnapper",
    "category": "recliners",
    "description": "A swivel glider recliner from the Trifecta collection in Smoke upholstery, fabric 1771-38.",
    "images": [
      "/images/products/catnapper-inventory-16505.webp",
      "/images/products/catnapper-16505-upholstery.webp"
    ],
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "stagedPhoto": true,
    "imageLabels": [
      "Trifecta Smoke Swivel Glider Recliner in the manufacturer’s room setting",
      "Smoke upholstery"
    ],
    "specifications": {
      "Fabric": "1771-38 Smoke",
      "Item type": "Recliner",
      "Motion": "Manual"
    }
  },
  {
    "id": "U3729",
    "brand": "Bassett",
    "name": "Flax Power Sofa",
    "category": "living-room",
    "description": "Flax Power Sofa from Bassett. For the loveseat in this group, search U3728.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Flax",
      "Motion": "Power"
    }
  },
  {
    "id": "U3728",
    "brand": "Bassett",
    "name": "Flax Power Loveseat",
    "category": "living-room",
    "description": "Flax Power Loveseat from Bassett. For the sofa in this group, search U3729.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Flax",
      "Motion": "Power"
    }
  },
  {
    "id": "FS0170DWMFX2",
    "brand": "Best Home Furnishings",
    "name": "Linen/Pewter Stationary Club Chair",
    "category": "living-room",
    "description": "A fixed-seat club chair in the Linen/Pewter colorway.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Club chair",
      "Showroom color": "Linen/Pewter",
      "Motion": "Stationary"
    }
  },
  {
    "id": "4890236",
    "brand": "Ashley",
    "name": "Stationary Chair and a Half",
    "category": "living-room",
    "description": "Wider than a standard armchair, this stationary chair-and-a-half is part of Premier’s Ashley seating inventory.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Motion": "Stationary",
      "Item type": "Accent chair"
    }
  },
  {
    "id": "4890230",
    "brand": "Ashley",
    "name": "Stationary Ottoman",
    "category": "living-room",
    "description": "An ottoman for use as a footrest alongside living-room seating.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Ottoman",
      "Motion": "Stationary"
    }
  },
  {
    "id": "6200F40",
    "brand": "Mayo",
    "name": "Stationary Chair",
    "category": "living-room",
    "description": "The armchair from Mayo’s 6200 group. The same showroom group includes sofa 6200F10 and ottoman 6200F50.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Chair",
      "Motion": "Stationary"
    }
  },
  {
    "id": "6200F10",
    "brand": "Mayo",
    "name": "6200 Group Sofa",
    "category": "living-room",
    "description": "A 93½-inch-wide sofa from Mayo’s 6200 group. Look up 6200F40 for the chair and 6200F50 for the ottoman.",
    "source": "https://www.mayofurniture.com/assets/documents/Product%20Catalog%20Spring%202019%20for%20iPad.pdf",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Dimensions": "93½″ W × 42½″ D × 37″ H",
      "Item type": "Sofa",
      "Motion": "Stationary"
    }
  },
  {
    "id": "6200F50",
    "brand": "Mayo",
    "name": "Stationary Ottoman",
    "category": "living-room",
    "description": "The footrest from Mayo’s 6200 group, listed alongside the 6200F40 chair.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Ottoman",
      "Motion": "Stationary"
    }
  },
  {
    "id": "0170R",
    "brand": "Best Home Furnishings",
    "name": "Smoke Stationary Wing Chair",
    "category": "living-room",
    "description": "The Andrea wing chair has an upright back and exposed front legs. The showroom lists the Smoke finish.",
    "source": "https://appadmin.besthf.com/best/Furniture/Chairs/Stationary-Chair/ANDREA",
    "storeReference": true,
    "images": [
      "/images/products/0170r-model.webp"
    ],
    "specifications": {
      "Item type": "Wing chair",
      "Showroom color": "Smoke",
      "Motion": "Stationary"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/0170R_33226.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "FS4130DWLFP",
    "brand": "Best Home Furnishings",
    "name": "Dark Brown Stationary Club Chair",
    "category": "living-room",
    "description": "A dark brown club chair with a stationary seat for a living room or reading corner.",
    "source": "https://appadmin.besthf.com/best/Furniture/Design-Collections/Field-and-Stream/KEATLING-FS2",
    "storeReference": true,
    "images": [
      "/images/products/fs4130dwlfp-model.webp"
    ],
    "specifications": {
      "Item type": "Club chair",
      "Showroom color": "Dark Brown",
      "Motion": "Stationary"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/FS4130_LFP_28671P_FA.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "3145",
    "brand": "Catnapper",
    "name": "Mushroom Sectional",
    "category": "living-room",
    "description": "The Turner collection pairs modular seating with soft Mushroom upholstery.",
    "source": "https://www.catnapper.com/Products/Sectionals/3145?sub=0",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sectional",
      "Showroom color": "Mushroom"
    }
  },
  {
    "id": "W2616",
    "brand": "Ashley",
    "name": "Black Entertainment Center",
    "category": "living-room",
    "description": "An 80-inch XL entertainment center with a black finish.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Entertainment center",
      "Showroom color": "Black"
    }
  },
  {
    "id": "11MZ13",
    "brand": "Best Home Furnishings",
    "name": "Metis Slate Power Lift Chair",
    "category": "recliners",
    "description": "The Metis combines powered reclining and seat lift. The showroom lists Slate upholstery.",
    "source": "https://www.besthf.com/best/Furniture/Recliners/Power-Lift/METIS-LIFT-RECLINER-ZG",
    "storeReference": true,
    "images": [
      "/images/products/11mz13-model.webp"
    ],
    "specifications": {
      "Item type": "Lift chair",
      "Showroom color": "Slate",
      "Motion": "Power"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/11MZ13_37116_FA.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "8807DAW",
    "brand": "TEI",
    "name": "Coat Rack",
    "category": "living-room",
    "description": "A coat rack for hanging outerwear in an entry or hallway.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Coat rack"
    }
  },
  {
    "id": "75115",
    "brand": "American Heartland",
    "name": "Green Kitchen Island with Wood Top",
    "category": "dining",
    "description": "A green base contrasts with a wood worktop, adding a prep surface to the kitchen.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Island",
      "Showroom color": "Green"
    }
  },
  {
    "id": "743-78",
    "brand": "Homestead",
    "name": "Power Loveseat",
    "category": "living-room",
    "description": "Power Loveseat from Homestead. For the sofa in this group, search 743-61.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Motion": "Power"
    }
  },
  {
    "id": "743-61",
    "brand": "Homestead",
    "name": "Power Sofa",
    "category": "living-room",
    "description": "Power Sofa from Homestead. For the loveseat in this group, search 743-78.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Power"
    }
  },
  {
    "id": "64571",
    "brand": "Catnapper",
    "name": "Torretta Chocolate Power Reclining Sofa",
    "category": "living-room",
    "description": "The Chocolate Torretta sofa has power lay-flat reclining seats and stitched arms with a Greek key detail. Switch to the loveseat view to compare the matching two-seat piece.",
    "source": "https://catnapper.com/Products/Reclining-Sofas/457?sub=0",
    "storeReference": false,
    "images": [
      "/images/products/64571_torretta_chocolate_sofa_angl.webp",
      "/images/products/64571_torretta_chocolate_sofa_angl2.webp",
      "/images/products/457_torretta_chocolate_cu2319.webp",
      "/images/products/457_torretta_chocolate_cu2318.webp"
    ],
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/64571_torretta_chocolate_sofa_angl.jpg",
    "imageLabels": [
      "Torretta sofa in Chocolate",
      "Torretta sofa with footrests extended",
      "Torretta living room in Chocolate",
      "Torretta collection with seats reclined"
    ],
    "specifications": {
      "Finish": "Chocolate",
      "Reclining mechanism": "Power lay-flat",
      "Item type": "Sofa",
      "Motion": "Power"
    }
  },
  {
    "id": "64572",
    "brand": "Catnapper",
    "name": "Torretta Chocolate Power Reclining Loveseat",
    "category": "living-room",
    "description": "Two seats recline at the touch of a button, with a USB port beside the control. The Chocolate upholstery matches the Torretta sofa.",
    "source": "https://catnapper.com/Products/Reclining-Sofas/457?sub=0",
    "storeReference": false,
    "images": [
      "/images/products/64572_torretta_chocolate_lvst_angl.webp",
      "/images/products/64572_torretta_chocolate_lvst_angl2.webp",
      "/images/products/457_torretta_chocolate_cu2319.webp",
      "/images/products/457_torretta_chocolate_cu2318.webp"
    ],
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/64572_torretta_chocolate_lvst_angl.jpg",
    "imageLabels": [
      "Torretta loveseat in Chocolate",
      "Torretta loveseat with footrests extended",
      "Torretta living room in Chocolate",
      "Torretta collection with seats reclined"
    ],
    "specifications": {
      "Finish": "Chocolate",
      "Reclining mechanism": "Power lay-flat",
      "Width": "63 inches",
      "Item type": "Loveseat",
      "Motion": "Power"
    }
  },
  {
    "id": "192",
    "brand": "Catnapper",
    "name": "Reclining Loveseat",
    "category": "living-room",
    "description": "Reclining seating in a loveseat size. Reference 190 identifies the Catnapper reclining sofa on the showroom list.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Motion": "Reclining"
    }
  },
  {
    "id": "190",
    "brand": "Catnapper",
    "name": "Reclining Sofa",
    "category": "living-room",
    "description": "A reclining sofa in the Catnapper range. For the smaller loveseat on the showroom list, look up 192.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Reclining"
    }
  },
  {
    "id": "4229423V",
    "brand": "C&L",
    "name": "Chocolate Gliding Reclining Loveseat",
    "category": "living-room",
    "description": "This Chocolate loveseat glides and reclines. The coordinating reclining sofa is listed under 4229423S.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Chocolate",
      "Motion": "Reclining / gliding"
    }
  },
  {
    "id": "4229423S",
    "brand": "C&L",
    "name": "Chocolate Reclining Sofa",
    "category": "living-room",
    "description": "A reclining sofa in Chocolate. Look up 4229423V for the gliding loveseat in the same color.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Chocolate",
      "Motion": "Reclining"
    }
  },
  {
    "id": "1191",
    "brand": "Catnapper",
    "name": "Stetson Lay-Flat Reclining Sofa",
    "category": "living-room",
    "description": "The Stetson sofa has lay-flat reclining seats and quilted detailing on the arms and lower back. The collection photo shows the Walnut finish with its coordinating loveseat.",
    "source": "https://catnapper.com/Products/Reclining-Sofas/119?sub=0",
    "storeReference": true,
    "images": [
      "/images/products/1191-supplier.webp"
    ],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Reclining"
    },
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/119_Stetson_Walnut_SofaLove_room.jpg"
  },
  {
    "id": "1192",
    "brand": "Catnapper",
    "name": "Stetson Lay-Flat Reclining Loveseat",
    "category": "living-room",
    "description": "The Stetson loveseat pairs two lay-flat reclining seats with quilted arm panels. The collection photo includes the coordinating sofa in Walnut.",
    "source": "https://catnapper.com/Products/Reclining-Sofas/119?sub=0",
    "storeReference": true,
    "images": [
      "/images/products/1191-supplier.webp"
    ],
    "specifications": {
      "Item type": "Loveseat",
      "Motion": "Reclining"
    },
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/119_Stetson_Walnut_SofaLove_room.jpg"
  },
  {
    "id": "756-61",
    "brand": "Homestead",
    "name": "Power Sofa",
    "category": "living-room",
    "description": "Power Sofa from Homestead. For the loveseat in this group, search 756-51.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Power"
    }
  },
  {
    "id": "756-51",
    "brand": "Homestead",
    "name": "Power Loveseat",
    "category": "living-room",
    "description": "Power Loveseat from Homestead. For the sofa in this group, search 756-61.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Motion": "Power"
    }
  },
  {
    "id": "4047",
    "brand": "Jackson Furniture",
    "name": "Platinum Stationary Sectional",
    "category": "living-room",
    "description": "The Canyon collection combines modular seating with Platinum upholstery. The room photo shows one possible layout with coordinating pieces.",
    "source": "https://jacksonfurniture.com/Products/Sectionals/4047?sub=0",
    "storeReference": true,
    "images": [
      "/images/products/4047-model.webp"
    ],
    "specifications": {
      "Item type": "Sectional",
      "Showroom color": "Platinum",
      "Motion": "Stationary"
    },
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/4047_148438148338_canyon_platinum_medsect_room.jpg"
  },
  {
    "id": "SP5442T",
    "brand": "TEI",
    "name": "Dining Table with Six Stools",
    "category": "dining",
    "description": "The showroom package includes one dining table and six stools.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Included": "Table and six stools"
    }
  },
  {
    "id": "108888-55",
    "brand": "Coaster",
    "name": "Table & Four Chairs",
    "category": "dining",
    "description": "A five-piece dining package with one table and four individual chairs.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Included": "Table and four chairs"
    }
  },
  {
    "id": "CC3046C",
    "brand": "TEI",
    "name": "Table & Four Chairs",
    "category": "dining",
    "description": "A five-piece dining package with one table and four individual chairs.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Included": "Table and four chairs"
    }
  },
  {
    "id": "D974",
    "brand": "Ashley",
    "name": "Cabalynn Extension Table, Four Chairs & Bench",
    "category": "dining",
    "description": "The Cabalynn set pairs a light brown trestle table with cushioned side chairs and an upholstered bench. The table extends from 84 to 108 inches with its removable leaf.",
    "source": "https://www.ashleydirect.com/Graphics/CatalogSheets/D974-35%28SDM%29.pdf",
    "storeReference": true,
    "images": [
      "/images/products/d974-cabalynn-dining.webp"
    ],
    "specifications": {
      "Included": "Table, four chairs and bench",
      "Table dimensions": "46″ W × 84–108″ L × 30″ H",
      "Leaf": "24″ removable",
      "Finish": "Light brown"
    },
    "imageLabels": [
      "Cabalynn dining table with chairs and an upholstered bench"
    ]
  },
  {
    "id": "5088",
    "brand": "AWF",
    "name": "Sarasota Pub Table, Four Chairs & Bench",
    "category": "dining",
    "description": "A dark tabletop contrasts with a white base. The showroom package includes four chairs and a cushioned bench.",
    "source": "https://warehousefurnitureindy.com/product/sarasota-brown-white-pub/",
    "storeReference": true,
    "images": [
      "/images/products/5088-sarasota-dining.webp"
    ],
    "specifications": {
      "Included": "Table, four chairs and bench",
      "Finish": "Brown and white",
      "Height class": "Pub height"
    },
    "imageLabels": [
      "Sarasota dark-top dining table with white chairs and a matching bench"
    ]
  },
  {
    "id": "SB3636BC",
    "brand": "TEI",
    "name": "Dining Table with Two Chairs",
    "category": "dining",
    "description": "A three-piece dining package with a table and two chairs.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Included": "Table and two chairs"
    }
  },
  {
    "id": "SHL3672T",
    "brand": "TEI",
    "name": "Shelton Extension Table with Four Chairs",
    "category": "dining",
    "description": "An 18-inch self-storing leaf extends the rectangular table from 54 to 72 inches. Premier’s showroom package includes four chairs.",
    "source": "https://www.mcfarlandfurniture.net/product/tei-shelton-jacobean-rustic-burnt-ginger-dining-table-shl3672-t-352717",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Table dimensions": "36¼″ W × 54–72″ L × 30″ H",
      "Finish": "Jacobean and rustic burnt ginger"
    }
  },
  {
    "id": "6556BW",
    "brand": "TEI",
    "name": "Table & Four Chairs",
    "category": "dining",
    "description": "A five-piece dining package with one table and four individual chairs.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Included": "Table and four chairs"
    }
  },
  {
    "id": "467321-2",
    "brand": "American Heartland",
    "name": "Wardrobe",
    "category": "bedroom",
    "description": "A freestanding wardrobe for additional bedroom clothing storage.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Wardrobe"
    }
  },
  {
    "id": "263017",
    "brand": "American Heartland",
    "name": "Three-Drawer Nightstand",
    "category": "bedroom",
    "description": "Three drawers keep bedside essentials within reach.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Nightstand"
    }
  },
  {
    "id": "5910RA4",
    "brand": "Best Home Furnishings",
    "name": "Graphite Reclining Sofa",
    "category": "living-room",
    "description": "A reclining sofa in Graphite upholstery. Ask to see fabric 21803 alongside your room colors.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Graphite",
      "Motion": "Reclining",
      "Fabric reference": "21803"
    }
  },
  {
    "id": "226503",
    "brand": "Jackson Furniture",
    "name": "Brett Honey Sofa",
    "category": "living-room",
    "description": "The Brett sofa pairs Honey upholstery with patterned accent pillows. The coordinating loveseat is item 226502.",
    "source": "https://jacksonfurniture.com/Products/Sofas/2265?sub=0",
    "storeReference": true,
    "images": [
      "/images/products/226503-supplier.webp"
    ],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Honey",
      "Motion": "Stationary"
    },
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/226503147526147626_Brett_Honey__Angle1.jpg"
  },
  {
    "id": "226502",
    "brand": "Jackson Furniture",
    "name": "Brett Honey Loveseat",
    "category": "living-room",
    "description": "The Brett loveseat pairs Honey upholstery and accent pillows with a shorter two-seat profile. It coordinates with sofa 226503.",
    "source": "https://jacksonfurniture.com/Products/Sofas/2265?sub=0",
    "storeReference": true,
    "images": [
      "/images/products/226502-supplier.webp"
    ],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Honey",
      "Motion": "Stationary"
    },
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/226502147526147626_Brett_Honey__Angle1.jpg"
  },
  {
    "id": "5930417",
    "brand": "Ashley",
    "name": "Slate Power Sofa",
    "category": "living-room",
    "description": "Power-operated reclining seating in Slate upholstery.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Slate",
      "Motion": "Power"
    }
  },
  {
    "id": "LV4220961",
    "brand": "AWF",
    "name": "Knoxville Brown Reclining Sofa",
    "category": "living-room",
    "description": "A reclining sofa in Knoxville Brown. Search LV4220960 for the loveseat in the same finish.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Knoxville Brown",
      "Motion": "Reclining"
    }
  },
  {
    "id": "LV4220960",
    "brand": "AWF",
    "name": "Knoxville Brown Reclining Loveseat",
    "category": "living-room",
    "description": "The Knoxville Brown loveseat offers reclining seating in a smaller footprint than sofa LV4220961.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Knoxville Brown",
      "Motion": "Reclining"
    }
  },
  {
    "id": "C15",
    "brand": "Best Home Furnishings",
    "name": "Knumelli Sand Club Chair",
    "category": "living-room",
    "description": "The Knumelli club chair has a broad seat and loose back cushion. It coordinates with the S15 sofa.",
    "source": "https://linqcdn.avbportal.com/documents/3ed52ed6-9509-466d-953f-8e2670481a5a.pdf",
    "storeReference": true,
    "images": [
      "/images/products/c15-model.webp"
    ],
    "specifications": {
      "Dimensions": "45″ W × 36″ D × 33″ H",
      "Item type": "Chair",
      "Showroom color": "Sand",
      "Motion": "Stationary"
    },
    "imageSource": "https://linqcdn.avbportal.com/documents/3ed52ed6-9509-466d-953f-8e2670481a5a.pdf",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "244202",
    "brand": "Jackson Furniture",
    "name": "Tyson Slate Loveseat",
    "category": "living-room",
    "description": "The two-seat Tyson loveseat has angled arms and Slate upholstery to match sofa 244203.",
    "source": "https://jacksonfurniture.com/Products/Sofas/2442?sub=0",
    "storeReference": true,
    "images": [
      "/images/products/244202-supplier.webp"
    ],
    "specifications": {
      "Item type": "Loveseat",
      "Motion": "Stationary"
    },
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/244202224728224828_Tyson_Lvst_Slate_Angle1_standard.jpg"
  },
  {
    "id": "244203",
    "brand": "Jackson Furniture",
    "name": "Tyson Slate Sofa",
    "category": "living-room",
    "description": "The Tyson sofa has angled arms and Slate upholstery. The coordinating loveseat is item 244202.",
    "source": "https://jacksonfurniture.com/Products/Sofas/2442?sub=0",
    "storeReference": true,
    "images": [
      "/images/products/244203-supplier.webp"
    ],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Stationary"
    },
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/244203224728224828_Tyson_Sofa_Slate_Angle1_standard.jpg"
  },
  {
    "id": "511094",
    "brand": "Coaster",
    "name": "Glenn Stationary Sofa",
    "category": "living-room",
    "description": "A stationary sofa from Coaster’s Glenn collection in light grey and grey.",
    "source": "https://www.coasterfurniture.com/furniture/category/Sofas/Glenn-Sofa/511094",
    "storeReference": true,
    "images": [
      "/images/products/511094-catalog.webp"
    ],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Stationary"
    },
    "imageSource": "https://pictures.coastercenter.com/items/511094/511094_01xHD.jpg",
    "photoNote": "Collection photo includes coordinating pieces sold separately."
  },
  {
    "id": "511092",
    "brand": "Coaster",
    "name": "Glenn Stationary Loveseat",
    "category": "living-room",
    "description": "A stationary Coaster loveseat for a smaller seating area.",
    "source": "https://www.coasterfurniture.com/furniture/category/Sofas/Glenn%20Loveseat/511092",
    "storeReference": true,
    "images": [
      "/images/products/511092-catalog.webp"
    ],
    "specifications": {
      "Item type": "Loveseat",
      "Motion": "Stationary"
    },
    "imageSource": "https://pictures.coastercenter.com/items/511092/511092_01xHD.jpg"
  },
  {
    "id": "S15",
    "brand": "Best Home Furnishings",
    "name": "Knumelli Sand Sofa",
    "category": "living-room",
    "description": "Loose back cushions and an 81½-inch frame define the Knumelli stationary sofa.",
    "source": "https://linqcdn.avbportal.com/documents/3ed52ed6-9509-466d-953f-8e2670481a5a.pdf",
    "storeReference": true,
    "images": [
      "/images/products/s15-model.webp"
    ],
    "specifications": {
      "Dimensions": "81.5″ W × 36″ D × 33″ H",
      "Item type": "Sofa",
      "Showroom color": "Sand",
      "Motion": "Stationary"
    },
    "imageSource": "https://linqcdn.avbportal.com/documents/3ed52ed6-9509-466d-953f-8e2670481a5a.pdf",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "LW05-S-MP",
    "brand": "AWF",
    "name": "Marian Light Gray Reclining Sofa",
    "category": "living-room",
    "description": "The Marian sofa features manual reclining seats, padded arms and Pearl Grey polyester upholstery.",
    "source": "https://www.bradleyfamilyfurniture.com/shop/p/marian-pearl-motion-collection",
    "storeReference": true,
    "images": [
      "/images/products/marian-pearl-room.webp"
    ],
    "specifications": {
      "Dimensions": "77.95″ W × 34.65″ D × 39.76″ H",
      "Item type": "Sofa",
      "Showroom color": "Light gray",
      "Motion": "Manual recline",
      "Fabric": "Polyester"
    },
    "imageSource": "https://images.squarespace-cdn.com/content/v1/67a6583a6f4ddc7f9a03295e/f38aa176-7e8e-4bb7-a1b0-a83f8f68c9cf/Untitled+design+-+2025-07-26T150906.811.png",
    "photoNote": "Photo shows the sofa and matching loveseat. This listing is for the sofa."
  },
  {
    "id": "215703",
    "brand": "Jackson Furniture",
    "name": "Olympus Ireland Sofa",
    "category": "living-room",
    "description": "An oversized Olympus sofa in the Ireland fabric, with loose accent pillows across the back.",
    "source": "https://jacksonfurniture.com/Products/Sofas/2157?sub=0",
    "storeReference": true,
    "images": [
      "/images/products/215703-supplier.webp"
    ],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Stationary"
    },
    "imageSource": "https://sales.jacksonfurnind.com/imagelib/Mediums/215703183985279885_Olympus_Sofa_Ireland_Angle_standard.jpg"
  },
  {
    "id": "6M57",
    "brand": "Best Home Furnishings",
    "name": "Lucas Desert Rocker Recliner",
    "category": "recliners",
    "description": "The Lucas has a rocking base and a tall, cushioned back. The showroom lists this recliner in Desert.",
    "source": "https://www.hootjudkins.com/pub/media/rockfile/b/e/best_catalog_motion_recliners_f19.pdf",
    "storeReference": true,
    "images": [
      "/images/products/6m57-model.webp"
    ],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Desert",
      "Motion": "Manual"
    },
    "imageSource": "https://www.hootjudkins.com/pub/media/rockfile/b/e/best_catalog_motion_recliners_f19.pdf",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "212511",
    "brand": "Jackson Furniture",
    "name": "Avondale Nutmeg Swivel Glider Recliner",
    "category": "recliners",
    "description": "A padded swivel glider recliner in Nutmeg upholstery with a high back and a manual reclining lever.",
    "source": "https://jacksonfurniture.com/Products/Sofas/2125?sub=0",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Nutmeg"
    }
  },
  {
    "id": "1AW47",
    "brand": "Best Home Furnishings",
    "name": "Cara Dove Rocker Recliner",
    "category": "recliners",
    "description": "The Cara rocker recliner has a compact silhouette and softly padded arms.",
    "source": "https://houseoffurniture.net/collections/cara/products/cara-rocker-recliner-1aw47-1",
    "storeReference": true,
    "images": [
      "/images/products/1aw47-model.webp"
    ],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Dove",
      "Motion": "Manual"
    },
    "imageSource": "https://houseoffurniture.net/cdn/shop/files/Best_20Home_20Furnishing_2024-03-01T17_32_06.272850_mfiqifwfpy_32e996f9-fddf-4b30-a9d1-4f674ccab76d_1200x1200.jpg?v=1734439351",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "7M17",
    "brand": "Best Home Furnishings",
    "name": "Corey Charcoal Rocker Recliner",
    "category": "recliners",
    "description": "The Corey rocker recliner has a 19-inch-wide seat and a 43½-inch back height measured from the floor.",
    "source": "https://www.besthf.com/bcassets/pdfs/TSS715_1_25.pdf",
    "storeReference": true,
    "images": [
      "/images/products/7m17-model.webp"
    ],
    "specifications": {
      "Dimensions": "41.5″ W × 40.5″ D × 43.5″ H",
      "Item type": "Recliner",
      "Showroom color": "Charcoal",
      "Motion": "Manual"
    },
    "imageSource": "https://www.besthf.com/bcassets/pdfs/TSS715_1_25.pdf",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "47132",
    "brand": "Catnapper",
    "name": "Recliner",
    "category": "recliners",
    "description": "A manual recliner in Catnapper fabric 1806-58. Ask the showroom for a swatch to compare with your seating.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Recliner",
      "Motion": "Manual",
      "Fabric reference": "1806-58"
    }
  },
  {
    "id": "70782",
    "brand": "C&L",
    "name": "Calgary Dove Recliner",
    "category": "recliners",
    "description": "A manual swivel glider recliner upholstered in Calgary Dove gray.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Calgary Dove",
      "Motion": "Manual",
      "Fabric reference": "151203"
    }
  },
  {
    "id": "LV59935-GR",
    "brand": "AWF",
    "name": "Manual Glider Recliner",
    "category": "recliners",
    "description": "The Ranger glider recliner pairs a manual release handle with a softly upholstered seat and back.",
    "source": "https://www.mwbeds.com/product/american-wholesale-furniture-ranger-beige-glider-recliner-lv59935-gr-1361562",
    "storeReference": true,
    "images": [
      "/images/products/lv59935-gr-supplier.webp"
    ],
    "specifications": {
      "Item type": "Recliner",
      "Motion": "Manual"
    },
    "imageSource": "https://linqcdn.avbportal.com/images/13dd9d3a-8707-4322-b46c-d4b69156cd83.jpg?h=600"
  },
  {
    "id": "1AW27",
    "brand": "Best Home Furnishings",
    "name": "Sondra Powder Blue Rocker Recliner",
    "category": "recliners",
    "description": "The Sondra rocker recliner combines a rocking base with a manually reclining seat.",
    "source": "https://appadmin.besthf.com/best/Furniture/Recliners/Manual/SONDRA",
    "storeReference": true,
    "images": [
      "/images/products/1aw27-model.webp"
    ],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Powder Blue",
      "Motion": "Manual"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/1AW27_20598.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "9N67LU",
    "brand": "Best Home Furnishings",
    "name": "Genet Rocker Recliner",
    "category": "recliners",
    "description": "Rolled arms with nailhead trim frame the Genet recliner. Ask the showroom about its upholstery and controls.",
    "source": "https://www.comfortcenter.com/product/best-home-furnishings-customizable-genet-power-rocker-recliner-9n67lu-356025",
    "storeReference": true,
    "images": [
      "/images/products/9n67lu-genet.webp"
    ],
    "specifications": {
      "Item type": "Recliner",
      "Motion": "Manual",
      "Fabric reference": "53556-L 18556-U"
    },
    "imageLabels": [
      "Genet recliner with rolled arms and nailhead trim"
    ],
    "photoNote": "Catalog photo shows a sample upholstery and control style."
  },
  {
    "id": "9MW87-1",
    "brand": "Best Home Furnishings",
    "name": "Cafe Recliner",
    "category": "recliners",
    "description": "The Brosmer rocker recliner pairs a deep, padded back with a manual reclining seat.",
    "source": "https://appsupport.besthf.com/best/Furniture/Recliners/Manual/BROSMER",
    "storeReference": true,
    "images": [
      "/images/products/9mw87-1-model.webp"
    ],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Cafe",
      "Motion": "Manual"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/9MW87_20516B.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "9MW87-1B",
    "brand": "Best Home Furnishings",
    "name": "Beige Recliner",
    "category": "recliners",
    "description": "The Brosmer rocker recliner pairs a deep, padded back with a manual reclining seat.",
    "source": "https://appsupport.besthf.com/best/Furniture/Recliners/Manual/BROSMER",
    "storeReference": true,
    "images": [
      "/images/products/9mw87-1-model.webp"
    ],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Beige",
      "Motion": "Manual"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/9MW87_20516B.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "9MW87-1G",
    "brand": "Best Home Furnishings",
    "name": "Graphite Recliner",
    "category": "recliners",
    "description": "The Brosmer rocker recliner pairs a deep, padded back with a manual reclining seat.",
    "source": "https://appsupport.besthf.com/best/Furniture/Recliners/Manual/BROSMER",
    "storeReference": true,
    "images": [
      "/images/products/9mw87-1-model.webp"
    ],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Graphite",
      "Motion": "Manual"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/9MW87_20516B.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "8506",
    "brand": "TEI",
    "name": "Black Hall Tree",
    "category": "living-room",
    "description": "A black hall tree with hanging space above a bench and blanket storage below.",
    "source": "https://www.wrightsfurniture.com/shop-living-room-furniture/hall-trees-coat-racks/tennessee-enterprises-hall-tree-with-blanket-storage-black/2395736332",
    "storeReference": true,
    "images": [
      "/images/products/8506-catalog.webp"
    ],
    "specifications": {
      "Item type": "Hall tree",
      "Showroom color": "Black"
    },
    "imageSource": "https://cdn.knorrweb.com/sites/wfufl/catalog/d56ba4aeab52a5f70127e7ce10714a76.jpg"
  },
  {
    "id": "4130",
    "brand": "Best Home Furnishings",
    "name": "Stationary Wing Chair",
    "category": "living-room",
    "description": "The Keatling wing chair has a stationary base and an upholstered back framed by side wings.",
    "source": "https://appsupport.besthf.com/best/Furniture/Chairs/Stationary-Chair/KEATLING",
    "storeReference": true,
    "images": [
      "/images/products/4130-model.webp"
    ],
    "specifications": {
      "Item type": "Wing chair",
      "Motion": "Stationary"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/4130HB_33913_FA.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "195-055",
    "brand": "Kith",
    "name": "Black Chest",
    "category": "bedroom",
    "description": "A black bedroom chest with five stacked drawers for folded clothing.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Chest",
      "Showroom color": "Black"
    }
  },
  {
    "id": "4375",
    "brand": "Catnapper",
    "name": "Blue Stationary Sectional",
    "category": "living-room",
    "description": "A stationary sectional in blue upholstery. Ask about the floor configuration when planning your layout.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sectional",
      "Showroom color": "Blue",
      "Motion": "Stationary"
    }
  },
  {
    "id": "30901",
    "brand": "Ashley",
    "name": "Emilia Caramel Sectional",
    "category": "living-room",
    "description": "A brown sectional with fixed seating. The showroom can confirm the configuration and overall footprint.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sectional",
      "Showroom color": "Brown",
      "Motion": "Stationary"
    }
  },
  {
    "id": "225",
    "brand": "Catnapper",
    "name": "Elliott Chocolate Reclining Sectional",
    "category": "living-room",
    "description": "Two reclining sections meet at the corner. The Chocolate chenille upholstery and patterned pillows match fabric 2151-09 on the showroom record.",
    "source": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "storeReference": false,
    "images": [
      "/images/products/catnapper-elliott-chocolate-sectional.webp",
      "/images/products/catnapper-elliott-chocolate-reclining.webp",
      "/images/products/catnapper-elliott-chocolate-chenille.webp"
    ],
    "collectionReference": true,
    "imageSource": "https://jfi.s3.amazonaws.com/downloads/Jackson_Catalog_Spring2024.pdf",
    "imageLabels": [
      "Elliott sectional in Chocolate, upright",
      "Elliott sectional with both end seats reclined",
      "Chocolate chenille upholstery detail"
    ],
    "specifications": {
      "Collection": "225 Elliott",
      "Upholstery": "Chocolate chenille · 2151-09",
      "Configuration": "Manufacturer shows a left-facing console section and a right-facing reclining section. Confirm the floor configuration with the showroom.",
      "Item type": "Sectional",
      "Motion": "Reclining"
    }
  },
  {
    "id": "3003",
    "brand": "AWF",
    "name": "Galen Chocolate Sofa",
    "category": "living-room",
    "description": "An 83-inch sofa with reversible seat cushions in chocolate polyester. Pairs with loveseat 3002.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Chocolate",
      "Motion": "Stationary"
    }
  },
  {
    "id": "3002",
    "brand": "AWF",
    "name": "Galen Chocolate Loveseat",
    "category": "living-room",
    "description": "A 59-inch loveseat with reversible seat cushions in chocolate polyester. Pairs with sofa 3003.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Chocolate",
      "Motion": "Stationary"
    }
  },
  {
    "id": "4900",
    "brand": "C&L",
    "name": "Gray Stationary Sofa",
    "category": "living-room",
    "description": "Gray Stationary Sofa from C&L. For the loveseat in this group, search 4902.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Gray",
      "Motion": "Stationary"
    }
  },
  {
    "id": "4902",
    "brand": "C&L",
    "name": "Gray Stationary Loveseat",
    "category": "living-room",
    "description": "Gray Stationary Loveseat from C&L. For the sofa in this group, search 4900.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Gray",
      "Motion": "Stationary"
    }
  },
  {
    "id": "2675-07",
    "brand": "C&L",
    "name": "Charcoal Stationary Sofa",
    "category": "living-room",
    "description": "Charcoal Stationary Sofa from C&L. For the loveseat in this group, search 2675-06.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Charcoal",
      "Motion": "Stationary"
    }
  },
  {
    "id": "2675-06",
    "brand": "C&L",
    "name": "Charcoal Stationary Loveseat",
    "category": "living-room",
    "description": "Charcoal Stationary Loveseat from C&L. For the sofa in this group, search 2675-07.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Charcoal",
      "Motion": "Stationary"
    }
  },
  {
    "id": "3380291",
    "brand": "Ashley",
    "name": "Reclining Sofa",
    "category": "living-room",
    "description": "A reclining Ashley sofa. Use the store reference when asking about upholstery and measurements.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Motion": "Reclining"
    }
  },
  {
    "id": "470",
    "brand": "Kith",
    "name": "Bedroom Set",
    "category": "bedroom",
    "description": "A queen-size bedroom group. Call with the item reference to confirm which pieces are included.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Size": "Queen",
      "Item type": "Bedroom set"
    }
  },
  {
    "id": "RM162",
    "brand": "TEI",
    "name": "Bedroom Set",
    "category": "bedroom",
    "description": "A queen-size bedroom group. Call with the item reference to confirm which pieces are included.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Size": "Queen",
      "Item type": "Bedroom set"
    }
  },
  {
    "id": "6743",
    "brand": "Homestead",
    "name": "Natalie parchment Recliner",
    "category": "recliners",
    "description": "Power controls adjust the recline on this chair in Natalie Parchment upholstery.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Natalie parchment",
      "Motion": "Power",
      "Fabric reference": "210-15"
    }
  },
  {
    "id": "1795",
    "brand": "Homestead",
    "name": "Espresso Recliner",
    "category": "recliners",
    "description": "A manual recliner in Espresso. It shares fabric 214-17 with the matching sofa and loveseat.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Recliner",
      "Showroom color": "Espresso",
      "Motion": "Manual",
      "Fabric reference": "214-17"
    }
  },
  {
    "id": "795-31",
    "brand": "Homestead",
    "name": "Espresso Reclining Sofa",
    "category": "living-room",
    "description": "A reclining sofa in Espresso fabric 214-17. Pair it with loveseat 795-21 or recliner 1795.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Showroom color": "Espresso",
      "Motion": "Reclining",
      "Fabric reference": "214-17"
    }
  },
  {
    "id": "795-21",
    "brand": "Homestead",
    "name": "Espresso Reclining Loveseat",
    "category": "living-room",
    "description": "Two seats in Espresso fabric 214-17 coordinate with reclining sofa 795-31.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Loveseat",
      "Showroom color": "Espresso",
      "Motion": "Reclining",
      "Fabric reference": "214-17"
    }
  },
  {
    "id": "11BZ13",
    "brand": "Best Home Furnishings",
    "name": "Ceres Bark Power Lift Chair",
    "category": "recliners",
    "description": "The Ceres power lift recliner raises the seat to help with standing. The showroom lists Bark upholstery.",
    "source": "https://www.besthf.com/best/Furniture/Recliners/Power-Lift/CERES-LIFT-RECLINER-ZG",
    "storeReference": true,
    "images": [
      "/images/products/11bz13-model.webp"
    ],
    "specifications": {
      "Item type": "Lift chair",
      "Showroom color": "Bark",
      "Motion": "Power"
    },
    "imageSource": "https://www.besthf.com/bcassets/prodimages2/highRes/11BZ13_37113_FA.jpg",
    "photoNote": "Manufacturer photo shows this model in a sample fabric. See the showroom for the listed finish."
  },
  {
    "id": "5743",
    "brand": "Homestead",
    "name": "Power Recliner",
    "category": "recliners",
    "description": "The reclining mechanism is power operated.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Recliner",
      "Motion": "Power"
    }
  },
  {
    "id": "549145",
    "brand": "Catnapper",
    "name": "Sofa",
    "category": "living-room",
    "description": "Catnapper sofa.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Sofa",
      "Fabric reference": "1284/29 3084"
    }
  },
  {
    "id": "54827",
    "brand": "Catnapper",
    "name": "Power Lift Chair",
    "category": "recliners",
    "description": "Power lift helps raise the seat for standing. Ask about seat height and depth to check the fit.",
    "source": "",
    "storeReference": true,
    "images": [],
    "specifications": {
      "Item type": "Lift chair",
      "Motion": "Power",
      "Fabric reference": "2008/45"
    }
  },
  {
    "id": "700811491-1050",
    "brand": "Beautyrest",
    "category": "mattresses",
    "name": "Black Hybrid LX-Class Firm",
    "description": "A 13½-inch hybrid queen mattress with a firm, tight-top sleep surface.",
    "images": [
      "/images/products/700811491-1050-catalog.webp"
    ],
    "source": "https://www.spencerstv.com/blog/benefits-of-a-beautyrest-extra-firm-mattress",
    "specifications": {
      "Size": "Queen",
      "Feel": "Firm",
      "Item type": "Mattress"
    },
    "imageSource": "https://cdn.knorrweb.com/beautyrest/800x800/8e8774e6ca154739997a3698eb93106c.webp"
  },
  {
    "id": "700811795-1050",
    "brand": "Beautyrest",
    "category": "mattresses",
    "name": "Black B-Class Plush Pillow Top",
    "description": "A plush pillow top adds a cushioned surface to this queen-size B-Class mattress.",
    "images": [
      "/images/products/700811795-1050-catalog.webp"
    ],
    "source": "https://www.fourstatesfurniture.com/shop-mattresses/mattresses/simmons-700811795-beautyrest-black-reg-b-class-plush-pillow-top-mattress/4159995944",
    "specifications": {
      "Size": "Queen",
      "Feel": "Plush pillow top",
      "Item type": "Mattress"
    },
    "imageSource": "https://cdn.knorrweb.com/beautyrest/800x800/2bfb66aea38702b29c56f9d0f08835a9.webp"
  },
  {
    "id": "MAT-TNH-02-Q",
    "brand": "Tuft & Needle",
    "category": "mattresses",
    "name": "Mint Hybrid Queen",
    "description": "A 12-inch hybrid mattress with a foam comfort layer and spring support.",
    "images": [
      "/images/products/mint-catalog.webp"
    ],
    "source": "https://naplab.com/mattress-reviews/tuft-and-needle-mint-hybrid-review/",
    "specifications": {
      "Size": "Queen",
      "Item type": "Mattress"
    },
    "imageSource": "https://media.naplab.com/2024/12/tuft-and-needle-mint-hybrid-5.jpg"
  },
  {
    "id": "700811413-1050",
    "brand": "Beautyrest",
    "category": "mattresses",
    "name": "Select Plush Pillow Top",
    "description": "A plush pillow top adds a soft, cushioned feel.",
    "images": [],
    "source": "",
    "specifications": {
      "Size": "Queen",
      "Feel": "Plush pillow top",
      "Item type": "Mattress"
    }
  },
  {
    "id": "700811423-1050",
    "brand": "Beautyrest",
    "category": "mattresses",
    "name": "Select Hybrid Firm Tight Top",
    "description": "A hybrid mattress with a firm feel and a smooth, tight-top surface.",
    "images": [],
    "source": "",
    "specifications": {
      "Size": "Queen",
      "Feel": "Firm",
      "Item type": "Mattress"
    }
  }
];
