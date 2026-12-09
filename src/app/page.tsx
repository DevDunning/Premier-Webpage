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
import { homeDescription } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Premier Furniture | McKenzie & Union City TN",
    description: homeDescription,
    url: "/",
    siteName: "Premier Furniture",
    images: [{ url: "/images/store1.webp", alt: "Premier Furniture showroom" }],
  },
};

export default function Home() {
  return (
    <main id="main-content">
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
