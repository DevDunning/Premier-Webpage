import { locations } from "@/lib/locations";

export const stores = [locations.mckenzie, locations.unionCity];
export const towns = ["McKenzie","Union City","Paris","Huntingdon","Dresden","Martin","Milan","Camden"];
export const slugify = (s:string) => s.toLowerCase().replace(/[^a-z0-9]+/g,"-");
export type Item = {
  name:string; brand:string; sku:string; room:string; slug:string; detail:string;
  features:string[]; image?:string; arrival?:string;
  clearance?: { price:number; original?:number; store:string; condition:string; quantity:number; expires:string };
};
export const items:Item[] = [
  {
    "name": "Mixed Motion Power Reclining Sofa & Loveseat",
    "brand": "Ashley",
    "sku": "PKG026541",
    "room": "living-room",
    "image": "https://www.lunafurn.com/cdn/shop/files/83505-15-DDT-CLSD-18-4X3-CROP.jpg?v=1779266353&width=1600",
    "detail": "A contemporary two-piece reclining set with soft gray seating, contrasting upholstery accents and generous cushioning. Adjustable headrests and zero-gravity power reclining make it an inviting choice for movie nights and everyday relaxation. Sofa PC8350515 measures 87 × 43 × 41 in. Loveseat PC8350518 measures 77 × 43 × 41 in.",
    "features": [
      "Power reclining and adjustable headrests",
      "Zero-gravity reclining",
      "Polyester and faux-leather upholstery",
      "USB-A and USB-C charging",
      "Sofa drop-down table with cup holders, lighting and charging",
      "Loveseat storage console with two cup holders",
      "Concealed armrest storage"
    ],
    "slug": "mixed-motion-power-reclining-sofa-loveseat"
  },
  {
    "name": "Next-Gen DuraPella Power Reclining Sofa & Loveseat",
    "brand": "Ashley",
    "sku": "PKG013054",
    "room": "living-room",
    "image": "https://ashleyfurniture.scene7.com/is/image/AshleyFurniture/22003-15-18?fit=fit&hei=1200&wid=1600",
    "detail": "A sophisticated two-tone sand reclining set with leather-look performance upholstery and modern seating controls. The coordinated sofa and console loveseat offer comfortable head and leg support, convenient charging and accessible storage.",
    "features": [
      "Water-repellent faux-leather performance upholstery",
      "Power reclining and adjustable headrests",
      "Zero-gravity reclining",
      "Extended footrests",
      "USB and wireless charging",
      "Sofa drop-down table and cup holders",
      "Loveseat storage console and cup holders"
    ],
    "slug": "next-gen-durapella-power-reclining-sofa-loveseat"
  },
  {
    "name": "Flynwood Swivel Glider Recliner",
    "brand": "Ashley",
    "sku": "PCU1340061",
    "room": "recliners",
    "image": "https://linqcdn.avbportal.com/images/86dcd902-4b19-4183-82ac-23a9ee0e5dfd.jpg?w=1200",
    "detail": "Rich espresso leather-match upholstery, a cushioned high back and soft padded arms create a classic, inviting recliner. Swivel, glide or recline manually for versatile everyday comfort.",
    "features": [
      "Manual reclining",
      "360-degree swivel",
      "Gentle gliding motion",
      "Top-grain leather on contact surfaces with matched faux leather elsewhere",
      "Padded arms and attached cushions",
      "Reinforced frame"
    ],
    "slug": "flynwood-swivel-glider-recliner"
  },
  {
    "name": "Lindsey Queen Sleeper Sofa",
    "brand": "Jackson Furniture",
    "sku": "228804",
    "room": "living-room",
    "detail": "A queen sleeper in plush chenille with Comfort Coil seating. Measures 89 × 43 × 39 in. Ask about available fabrics.",
    "features": [
      "Queen-size sleeper",
      "Plush chenille upholstery",
      "Comfort Coil seating",
      "Comfor-Gel comfort",
      "Steel Tech framing"
    ],
    "slug": "lindsey-queen-sleeper-sofa"
  },
  {
    "name": "Dining Server",
    "brand": "Ashley",
    "sku": "D641-60",
    "room": "dining",
    "detail": "Server cabinet",
    "features": [],
    "slug": "dining-server"
  },
  {
    "name": "Loganeer Dining Set",
    "brand": "Ashley",
    "sku": "D619-48; D619-01",
    "room": "dining",
    "detail": "Dining table with 6 chairs",
    "features": [],
    "slug": "loganeer-dining-set"
  },
  {
    "name": "Beach 5-Drawer Chest",
    "brand": "A&H Woodworking",
    "sku": "264617-501",
    "room": "bedroom",
    "detail": "5-drawer chest",
    "features": [],
    "slug": "beach-5-drawer-chest"
  },
  {
    "name": "Ashley Chest",
    "brand": "Ashley",
    "sku": "B440-46",
    "room": "bedroom",
    "detail": "Chest of drawers",
    "features": [],
    "slug": "ashley-chest"
  },
  {
    "name": "Mountain 5-Drawer Chest",
    "brand": "A&H Woodworking",
    "sku": "264617-701",
    "room": "bedroom",
    "detail": "5-drawer chest",
    "features": [],
    "slug": "mountain-5-drawer-chest"
  },
  {
    "name": "Shaehartin Queen Bedroom Group",
    "brand": "Ashley",
    "sku": "PCB3167",
    "room": "bedroom",
    "detail": "Queen bed, chest and 1 nightstand",
    "features": [],
    "slug": "shaehartin-queen-bedroom-group"
  },
  {
    "name": "Vonitta Bay Chest",
    "brand": "Ashley",
    "sku": "PCB2648-46",
    "room": "bedroom",
    "detail": "Chest of drawers",
    "features": [],
    "slug": "vonitta-bay-chest"
  },
  {
    "name": "Vonitta Bay Dresser with Mirror",
    "brand": "Ashley",
    "sku": "PCB2648-31; PCB2648-36",
    "room": "bedroom",
    "detail": "Dresser and mirror",
    "features": [],
    "slug": "vonitta-bay-dresser-with-mirror"
  },
  {
    "name": "Vonitta Bay 2-Drawer Nightstand",
    "brand": "Ashley",
    "sku": "PCB2648-92",
    "room": "bedroom",
    "detail": "2-drawer nightstand",
    "features": [],
    "slug": "vonitta-bay-2-drawer-nightstand"
  },
  {
    "name": "Rustic Mountain Chest",
    "brand": "T.E.I.",
    "sku": "BM3216",
    "room": "bedroom",
    "detail": "Chest",
    "features": [],
    "slug": "rustic-mountain-chest"
  },
  {
    "name": "Rustic Mountain Nightstand",
    "brand": "T.E.I.",
    "sku": "BM1624",
    "room": "bedroom",
    "detail": "Nightstand",
    "features": [],
    "slug": "rustic-mountain-nightstand"
  },
  {
    "name": "Carianna Leather-Match Sofa",
    "brand": "Ashley",
    "sku": "5760438",
    "room": "living-room",
    "detail": "Sofa",
    "features": [],
    "slug": "carianna-leather-match-sofa"
  },
  {
    "name": "Carianna Leather-Match Loveseat",
    "brand": "Ashley",
    "sku": "5760435",
    "room": "living-room",
    "detail": "Loveseat",
    "features": [],
    "slug": "carianna-leather-match-loveseat"
  },
  {
    "name": "Aviemore Sofa",
    "brand": "Ashley",
    "sku": "2430538",
    "room": "living-room",
    "detail": "Sofa",
    "features": [],
    "slug": "aviemore-sofa"
  },
  {
    "name": "Glenn Upholstered Loveseat",
    "brand": "Coaster",
    "sku": "511095",
    "room": "living-room",
    "detail": "Loveseat",
    "features": [],
    "slug": "glenn-upholstered-loveseat"
  },
  {
    "name": "Glenn Upholstered Sofa",
    "brand": "Coaster",
    "sku": "511094",
    "room": "living-room",
    "detail": "Sofa",
    "features": [],
    "slug": "glenn-upholstered-sofa"
  }
];
export const brands = Array.from(new Set(items.map(i=>i.brand)));
export const activeDeal = (i:Item) => i.clearance && i.clearance.quantity>0 && Date.parse(i.clearance.expires)>Date.now() ? i.clearance : undefined;
