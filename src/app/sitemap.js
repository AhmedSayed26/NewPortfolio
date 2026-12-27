import { lastUpdated, siteUrl } from "@/lib/site";

export default function sitemap() {
  return [
    {
      url: siteUrl,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
