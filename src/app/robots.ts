import type { MetadataRoute } from "next";
import {
  absoluteUrl,
  isIndexableDeployment,
} from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Allow crawlers to see the noindex directive on the old public Vercel URL.
  if (!isIndexableDeployment && process.env.VERCEL_ENV === "production") {
    return { rules: { userAgent: "*", allow: "/", disallow: "/api/" } };
  }
  if (!isIndexableDeployment) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      {
        userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot"],
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
