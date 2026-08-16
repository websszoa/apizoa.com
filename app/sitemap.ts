import type { MetadataRoute } from "next";

import { APP_SITE_URL } from "@/lib/constants";
import { NEWS_ITEMS } from "@/lib/news";

const PUBLIC_ROUTES = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/api-search", changeFrequency: "weekly", priority: 0.9 },
  { path: "/apis/marathon", changeFrequency: "weekly", priority: 0.9 },
  { path: "/apis/marathon/data", changeFrequency: "weekly", priority: 0.8 },
  { path: "/apis/marathon/docs", changeFrequency: "monthly", priority: 0.8 },
  { path: "/apis/marathon/test", changeFrequency: "monthly", priority: 0.7 },
  { path: "/news", changeFrequency: "weekly", priority: 0.8 },
  { path: "/support", changeFrequency: "monthly", priority: 0.6 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/policy", changeFrequency: "yearly", priority: 0.3 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = PUBLIC_ROUTES.map((route) => ({
    url: `${APP_SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const news: MetadataRoute.Sitemap = NEWS_ITEMS.map((item) => ({
    url: `${APP_SITE_URL}/news/${item.slug}`,
    lastModified: new Date(`${item.date}T00:00:00+09:00`),
    changeFrequency: "monthly",
    priority: item.type === "blog" ? 0.8 : 0.7,
  }));

  return [...routes, ...news];
}
