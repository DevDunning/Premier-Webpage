import Hero from "./sections/Hero";
import TrustBar from "./sections/TrustBar";
import Promotions from "./sections/Promotions";
import Clearance from "./sections/Clearance";
import BrandCarousel from "./sections/Brandcar";
import Categories from "./sections/Categories";
import FeaturedShowcase from "./sections/FeaturedShowcase";
import Services from "./sections/Services";
import WhyUs from "./sections/WhyUs";
import Contact from "./sections/Contact";
import { homeDescription, siteUrl } from "@/lib/seo";
import type { Metadata } from "next";

const title = "Premier Furniture & Mattresses | McKenzie & Union City, TN";
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Premier Furniture",
  url: siteUrl,
  publisher: {
    "@type": "Organization",
    "@id": siteUrl + "/#organization",
    name: "Premier Furniture",
    url: siteUrl,
    logo: siteUrl + "/images/logo.png",
  },
};

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title,
    description: homeDescription,
    url: "/",
    siteName: "Premier Furniture",
    images: [{ url: "/images/store1.webp", alt: "Premier Furniture showroom" }],
  },
};

export default function Home() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <Hero />
      <Categories />
      <TrustBar />
      <Promotions />
      <Clearance />
      <BrandCarousel />
      <FeaturedShowcase />
      <Services />
      <WhyUs />
      <Contact />
    </main>
  );
}
