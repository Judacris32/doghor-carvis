import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { pieces } from "@/content/collection";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/collection", "/bespoke", "/behind-the-scenes", "/about", "/recognition", "/contact"];
  return [
    ...routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.8 })),
    ...pieces.map((p) => ({ url: `${site.url}/collection/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
