import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import { absolute, brand, presentation } from "../content/seo";
import { fullName, site } from "../content/site";
import { articlePath, blogPath, firstImage, type Article } from "../content/blog/types";

const data: { review: boolean; posts: Article[] } = JSON.parse(
  readFileSync(".blog-cache/articles.json", "utf8"),
);
export const { review, posts: articles } = data;
export const findArticle = (slug: string) => articles.find((post) => post.slug === slug);

export function blogMetadata(post?: Article): Metadata {
  const title = (post?.title ?? "Engineering notes") + " | " + fullName;
  const description =
    post?.excerpt ??
    "Engineering notes by " + fullName + " on Python backend development, API design and databases.";
  const url = absolute(post ? articlePath(post.slug) : blogPath);
  const poster = post && firstImage(post.media);
  const image = poster
    ? { url: absolute(poster.original), alt: poster.alt, width: poster.width, height: poster.height }
    : presentation().image;
  const index = !review && articles.length > 0;
  return {
    title,
    description,
    alternates: { canonical: url },
    authors: [{ name: fullName, url: absolute("/") }],
    robots: { index, follow: true, googleBot: { index, follow: true, "max-image-preview": "large" } },
    openGraph: {
      title,
      description,
      url,
      siteName: brand,
      images: [image],
      ...(post
        ? {
            type: "article",
            publishedTime: post.publishedAt,
            modifiedTime: post.updatedAt,
            authors: [absolute("/")],
            tags: post.tags,
          }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function blogSchema(post?: Article) {
  const author = { "@type": "Person", "@id": absolute("/#person"), name: fullName, url: absolute("/") };
  const blog = {
    "@type": "Blog",
    "@id": absolute(blogPath) + "#blog",
    name: "Engineering notes",
    url: absolute(blogPath),
    author,
    inLanguage: site.language,
    isPartOf: { "@id": absolute("/#website") },
  };
  const url = post ? absolute(articlePath(post.slug)) : blog.url;
  const entity = post
    ? {
        "@type": "BlogPosting",
        "@id": url + "#article",
        url,
        headline: post.title,
        description: post.excerpt,
        author,
        mainEntityOfPage: url,
        isPartOf: { "@id": blog["@id"] },
        articleSection: post.category,
        image: absolute(firstImage(post.media).original),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: site.language,
      }
    : null;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": entity ? [blog, entity] : [blog],
  }).replace(/</g, "\\u003c");
}
