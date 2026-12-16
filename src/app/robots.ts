import type { MetadataRoute } from "next";
import { isMaintenanceMode, isPreviewBuild } from "@/lib/maintenance";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(isMaintenanceMode || isPreviewBuild ? {} : { sitemap: `${siteUrl}/sitemap.xml` }),
  };
}
