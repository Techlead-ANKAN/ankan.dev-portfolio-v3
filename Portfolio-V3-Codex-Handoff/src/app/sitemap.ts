import type { MetadataRoute } from "next";
import { absolute, presentation, published } from "../content/seo";
import { articles, review } from "../lib/blog";
import { articlePath, blogPath } from "../content/blog/types";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const portfolio = [presentation(), ...published().map(presentation)].map(({ url }) => ({ url }));
  if (review || !articles.length) return portfolio;
  return [
    ...portfolio,
    { url: absolute(blogPath) },
    ...articles.map(post => ({
      url: absolute(articlePath(post.slug)),
      lastModified: post.updatedAt ?? post.publishedAt,
    })),
  ];
}
