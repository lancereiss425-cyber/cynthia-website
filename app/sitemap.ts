import type { MetadataRoute } from "next";

const base = "https://cynthia-rotenberger.nickseedorf.chatgpt.site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/story", "/music", "/ministry", "/watch", "/connect", "/stewardship", "/privacy"].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: new Date("2026-08-11"),
      changeFrequency: path === "" ? "monthly" : "yearly",
      priority: path === "" ? 1 : 0.7,
    }),
  );
}
