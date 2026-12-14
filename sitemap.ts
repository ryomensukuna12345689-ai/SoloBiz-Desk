import type { MetadataRoute } from "next";
import { SITE, TOOL_META } from "@/lib/site";
import { ARTICLES } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");
  const now = new Date();

  const pages = ["", "/tools", "/pricing", "/blog", "/about", "/contact", "/privacy", "/terms", "/cookies", "/refund-policy", "/ai-disclaimer"].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/tools" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : path === "/tools" || path === "/pricing" ? 0.9 : 0.6
  }));

  const tools = TOOL_META.map((tool) => ({
    url: `${base}/tools/${tool.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));

  const articles = ARTICLES.map((article) => ({
    url: `${base}/blog/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "yearly" as const,
    priority: 0.6
  }));

  return [...pages, ...tools, ...articles];
}
