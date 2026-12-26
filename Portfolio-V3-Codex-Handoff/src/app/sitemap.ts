import type { MetadataRoute } from "next";
import { presentation, published } from "../content/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [presentation(), ...published().map(presentation)].map(({ url }) => ({ url }));
}
