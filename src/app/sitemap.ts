import type { MetadataRoute } from "next";

const baseUrl = "https://www.slatelanedispatch.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/ai`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
