import type { MetadataRoute } from "next";
import { config, policies } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/safety", "/help", "/plans", "/updates", "/legal", "/delete-account", "/contact", ...policies.map((p) => `/legal/${p.slug}`)];
  return pages.map((p) => ({ url: `${config.siteUrl}${p}`, changeFrequency: "weekly", priority: p === "" ? 1 : 0.6 }));
}
