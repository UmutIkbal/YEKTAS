import type { MetadataRoute } from "next";

const baseUrl = "https://yaktasturizm.com";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/hizmetlerimiz`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/arac-filosu`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/kurumsal`, changeFrequency: "yearly", priority: 0.7 },
  ];
}
