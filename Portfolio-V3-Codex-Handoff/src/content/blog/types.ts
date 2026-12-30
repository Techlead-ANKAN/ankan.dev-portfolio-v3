export type Block =
  | { type: "paragraph" | "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; language: string; text: string };

export type Section = { id: string; heading: string; blocks: Block[] };
type Picture = { src: string; alt: string };
type Media<I, P> =
  | ({ type: "image" } & I)
  | { type: "gallery"; images: I[] }
  | ({ type: "pdf"; src: string; title: string; summary: string } & P);

type Story = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  sections: Section[];
  takeaway?: string;
  linkedinUrl?: string;
  updatedAt?: string;
};

export type Entry = Story &
  ({ status: "draft"; publishedAt?: string } | { status: "published"; publishedAt: string }) & {
    media: Media<Picture, { preview?: Picture }>;
  };

export type Poster = Picture & {
  width: number;
  height: number;
  srcSet: string;
  original: string;
};
export type Article = Story & {
  publishedAt?: string;
  minutes: number;
  media: Media<Poster, { pages: number; preview: Poster; remainingPages: Poster[] }>;
};
// Keep the preload and the rendered picture on the same responsive candidate.
export const cardSizes =
  "(min-width: 1645px) 448px, (min-width: 1024px) 27.5vw, (min-width: 700px) 45vw, 43vw";
export const blogPath = "/blog/";
export const articlePath = (slug: string) => blogPath + slug + "/";
export const firstImage = (media: Article["media"]) =>
  media.type === "image" ? media : media.type === "pdf" ? media.preview : media.images[0];
