import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ecoconnect.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/issues", "/issues/"],
        disallow: ["/official", "/my-reports", "/profile", "/notifications", "/login"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
