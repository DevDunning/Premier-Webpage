import type { Metadata } from "next";
import Clearance from "../sections/Clearance";
import Contact from "../sections/Contact";

const title = "Furniture Clearance in McKenzie & Union City, TN | Premier Furniture";
const description = "Browse green-tag sofas, loveseats, recliners and more with showroom prices. Call Premier Furniture in McKenzie or Union City to check the piece before you visit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/clearance" },
  openGraph: {
    title, description, url: "/clearance", type: "website", siteName: "Premier Furniture",
    images: [{ url: "/images/products/boxberg-bark-clearance-room.webp", alt: "Ashley Boxberg reclining loveseat in Bark brown" }],
  },
};

export default function ClearancePage() {
  return <main id="main-content"><Clearance fullPage /><Contact /></main>;
}
