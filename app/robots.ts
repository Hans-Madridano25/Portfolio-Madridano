import type { MetadataRoute } from "next";
import { isIndexableDeployment, site } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: isIndexableDeployment ? "/" : undefined,
      disallow: isIndexableDeployment ? undefined : "/",
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
