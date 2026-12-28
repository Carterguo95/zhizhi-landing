import type { MetadataRoute } from "next";
import { journal } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://zhizhi.one", changeFrequency: "weekly", priority: 1 },
    ...journal.map((post) => ({ url: "https://zhizhi.one/journal/" + post.slug })),
    ...["privacy", "support", "en/privacy", "en/support"].map((path) => ({
      url: "https://zhizhi.one/" + path,
    })),
  ];
}
