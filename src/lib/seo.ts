import type { Metadata } from "next";
import type { ShowroomLocation } from "@/lib/locations";
import { getCategory } from "@/data/categories";

export const siteUrl = "https://www.premier.furniture";
export const homeDescription =
  "Browse sofas, recliners, bedroom furniture, dining sets, and mattresses at Premier Furniture in McKenzie and Union City, Tennessee.";

export function categoryMetadata(slug: string): Metadata {
  const category = getCategory(slug);
  const title = `${category.title} in West TN | Premier Furniture`;
  const description = `${category.summary} Visit Premier Furniture in McKenzie or Union City, TN.`;
  const url = `/categories/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      siteName: "Premier Furniture",
      images: [{ url: category.image, alt: category.imageAlt }],
    },
  };
}

export function showroomPath(showroom: ShowroomLocation) {
  return `/showrooms/${showroom.slug}`;
}

export function showroomStructuredData(showroom: ShowroomLocation) {
  const url = siteUrl + showroomPath(showroom);
  return {
    "@type": "FurnitureStore",
    "@id": url + "#store",
    name: "Premier Furniture",
    url,
    logo: siteUrl + "/images/logo.png",
    parentOrganization: { "@id": siteUrl + "/#organization", "@type": "Organization", name: "Premier Furniture", url: siteUrl },
    telephone: showroom.phone.replace("tel:", ""),
    hasMap: showroom.maps,
    openingHours: showroom.hours.flatMap(entry => entry.schemaHours ? [entry.schemaHours] : []),
    address: {
      "@type": "PostalAddress",
      ...showroom.postalAddress,
      addressRegion: "TN",
      addressCountry: "US",
    },
  };
}
