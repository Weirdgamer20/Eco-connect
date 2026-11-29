import type { MetadataRoute } from "next";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ecoconnect.vercel.app";
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteUrl}/issues`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/report`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  if (!apiUrl) {
    return staticRoutes;
  }

  try {
    const res = await fetch(`${apiUrl}/issues?limit=100`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return staticRoutes;

    const payload = (await res.json()) as {
      success?: boolean;
      data?: Array<{ id: string; updatedAt?: string }>;
    };

    if (!payload.success || !Array.isArray(payload.data)) {
      return staticRoutes;
    }

    const issueRoutes: MetadataRoute.Sitemap = payload.data.map((issue) => ({
      url: `${siteUrl}/issues/${issue.id}`,
      lastModified: issue.updatedAt ? new Date(issue.updatedAt) : new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    }));

    return [...staticRoutes, ...issueRoutes];
  } catch {
    return staticRoutes;
  }
}
