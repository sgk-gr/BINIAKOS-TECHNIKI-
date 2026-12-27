import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://biniakos-techniki.vercel.app"
  ).replace(/\/$/, "");
  const now = new Date();
  return [
    {
      url: `${baseUrl}/gemi`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
