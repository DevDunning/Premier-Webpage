import { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { isMaintenanceMode } from "@/lib/maintenance";
import { priorityProductIds, productPagePath } from "@/lib/product-pages";
import { showrooms } from "@/lib/locations";
import { showroomPath, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isMaintenanceMode) return [];

  return [
    {
      url: `${siteUrl}/`,
    },
    { url: `${siteUrl}/clearance` },
    ...showrooms.map(showroom => ({ url: siteUrl + showroomPath(showroom) })),
    ...priorityProductIds.map(id => ({ url: siteUrl + productPagePath(id) })),
    ...categories.map((category) => ({
      url: `${siteUrl}/categories/${category.slug}`,
    })),
  ];
}
