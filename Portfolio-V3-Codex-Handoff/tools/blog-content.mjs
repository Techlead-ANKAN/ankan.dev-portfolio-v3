import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  copyFileSync,
  rmSync,
  renameSync,
  mkdtempSync,
} from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";
import { fullName } from "../src/content/site.ts";

const kebab = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function check(condition, message) {
  if (!condition) throw new Error(message);
}
function text(value, label) {
  check(
    typeof value === "string" && value.trim() && value === value.trim(),
    label + " must be non-empty and trimmed",
  );
}
function date(value, label) {
  text(value, label);
  check(
    /^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:0\d|1[0-4]):[0-5]\d)$/.test(
      value,
    ) &&
      Number.isFinite(Date.parse(value)) &&
      new Date(value.slice(0, 10)).toISOString().startsWith(value.slice(0, 10)),
    label + " requires a real ISO date, time and timezone",
  );
}
function input(root, src, pattern) {
  text(src, "media path");
  check(
    /^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\.[a-zA-Z]+$/.test(src) && pattern.test(src),
    "Invalid media path or format: " + src,
  );
  let path = root;
  for (const part of src.split("/")) {
    check(
      existsSync(path) && readdirSync(path).includes(part),
      "Missing media (check spelling and case): " + src,
    );
    path = join(path, part);
    check(!lstatSync(path).isSymbolicLink(), "Media cannot be a symlink: " + src);
  }
  check(lstatSync(path).isFile(), "Expected a file: " + src);
  return path;
}
const imageFile = (root, src) => input(root, src, /\.(png|jpe?g|webp|avif)$/i);
function validate(entry, root, slugs) {
  const { slug, category, tags, sections, media, status, publishedAt, updatedAt, linkedinUrl } = entry;
  for (const field of ["slug", "title", "excerpt", "category", "author"]) text(entry[field], field);
  check(
    kebab.test(slug) && !/^(?:con|nul|aux|prn|com\d|lpt\d)$/.test(slug) && !slugs.has(slug),
    "Invalid or duplicate slug",
  );
  slugs.add(slug);
  check(category.toLowerCase() !== "all", "All is reserved for filters");
  check(entry.author === fullName, "Expected portfolio author " + fullName);
  check(Array.isArray(tags) && tags.length, "Missing tags");
  tags.forEach((t) => text(t, "tag"));
  check(status === "published" || status === "draft", "Unknown status");
  if (status === "published" || publishedAt !== undefined) date(publishedAt, "publishedAt");
  if (updatedAt !== undefined) {
    date(updatedAt, "updatedAt");
    check(
      Date.parse(updatedAt) > Date.parse(publishedAt) && Date.parse(updatedAt) <= Date.now(),
      "updatedAt must be a later, completed edit",
    );
  }
  if (linkedinUrl !== undefined) {
    text(linkedinUrl, "linkedinUrl");
    const url = URL.parse(linkedinUrl);
    check(
      url?.protocol === "https:" &&
        !/[\s\\\p{Cc}]/u.test(linkedinUrl) &&
        ((/^https:\/\/(?:www\.)?linkedin\.com\/(?:posts|feed\/update)\/[^/?#]+/.test(linkedinUrl) &&
          /^\/(?:posts|feed\/update)\/[^/]+\/?$/.test(url.pathname)) ||
          /^https:\/\/lnkd\.in\/(?:p\/)?[A-Za-z0-9_-]{2,}\/?(?:[?#].*)?$/.test(linkedinUrl)),
      "Expected an HTTPS LinkedIn post URL",
    );
  }
  if (entry.takeaway !== undefined) text(entry.takeaway, "takeaway");
  check(Array.isArray(sections) && sections.length, "Missing sections");
  const ids = new Set(["media", "main", "section-links", "splash", "splash-session"]);
  for (const { id, heading, blocks } of sections) {
    text(id, "section ID");
    check(kebab.test(id) && !ids.has(id), "Invalid or duplicate section ID: " + id);
    ids.add(id);
    text(heading, "heading");
    check(Array.isArray(blocks) && blocks.length, "No blocks in " + id);
    for (const block of blocks) {
      check(["paragraph", "quote", "code", "list"].includes(block.type), "Unsupported block in " + id);
      if (block.type === "code") text(block.language, "language");
      if (block.type === "list") {
        check(Array.isArray(block.items) && block.items.length, "Empty list");
        block.items.forEach((item) => text(item, "list item"));
      } else text(block.text, id + " text");
    }
  }
  const picture = (p) => {
    text(p.alt, "image alt");
    imageFile(root, p.src);
  };
  if (media?.type === "image") picture(media);
  else if (media?.type === "gallery") {
    check(Array.isArray(media.images) && media.images.length >= 2, "Gallery needs at least two slides");
    media.images.forEach(picture);
    check(new Set(media.images.map((p) => p.src)).size === media.images.length, "Duplicate slide");
  } else if (media?.type === "pdf") {
    text(media.title, "PDF title");
    text(media.summary, "PDF summary");
    input(root, media.src, /\.pdf$/i);
    if (media.preview) picture(media.preview);
  } else throw Error("Missing or unsupported media");
}
export function selectPosts(entries, root, now = Date.now()) {
  const slugs = new Set();
  for (const [index, entry] of entries.entries()) {
    try {
      validate(entry, root, slugs);
    } catch (cause) {
      throw Error("Blog " + (entry?.slug || "entry " + (index + 1)) + ": " + cause.message, { cause });
    }
  }
  return entries
    .filter((p) => p.status === "published" && Date.parse(p.publishedAt) <= now)
    .sort(
      (a, b) =>
        Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.slug.localeCompare(b.slug, "en"),
    );
}

async function prepare(entry, root, output) {
  const { media, slug, status, ...story } = entry;
  const dir = join(output, slug);
  mkdirSync(dir);
  const url = (name) => "/blog-media/" + slug + "/" + name;
  async function poster({ src, alt }, index = 0) {
    const source = typeof src === "string" ? imageFile(root, src) : src;
    const image = sharp(source).autoOrient();
    const meta = await image.metadata();
    const { width, height } = meta.autoOrient ?? meta;
    const variants = [];
    const base = String(index + 1) + "-";
    for (const w of new Set([240, 360, 480, 672].filter((n) => n < width).concat(Math.min(width, 800)))) {
      const name = base + w + ".avif";
      let quality = 49,
        bytes;
      do {
        bytes = await image.clone().resize(w).avif({ quality, effort: 4 }).toBuffer();
        quality -= 4;
      } while (bytes.length > 180000 && quality >= 37);
      writeFileSync(join(dir, name), bytes);
      variants.push({ w, src: url(name) });
    }
    const fallback = base + "preview.webp";
    await image
      .clone()
      .resize({ width: 480, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(join(dir, fallback));
    const original = base + "full.webp";
    await image.clone().webp({ quality: 94 }).toFile(join(dir, original));
    return {
      alt,
      width,
      height,
      original: url(original),
      src: url(fallback),
      srcSet: variants.map((v) => v.src + " " + v.w + "w").join(", "),
    };
  }
  async function pdf() {
    const path = join(root, media.src);
    const { getDocument } = await import("pdfjs-dist/legacy/build/pdf.mjs");
    const task = getDocument({
      data: new Uint8Array(readFileSync(path)),
      isEvalSupported: false,
      standardFontDataUrl: resolve("node_modules/pdfjs-dist/standard_fonts") + "/",
    });
    try {
      const doc = await task.promise;
      // Render serially to keep only one PDF canvas in memory at a time.
      async function renderPage(number) {
        const page = await doc.getPage(number);
        const viewport = page.getViewport({ scale: 1200 / page.getViewport({ scale: 1 }).width });
        const canvas = doc.canvasFactory.create(Math.ceil(viewport.width), Math.ceil(viewport.height));
        try {
          await page.render({ canvasContext: canvas.context, viewport }).promise;
          return {
            src: canvas.canvas.toBuffer("image/png"),
            alt: media.title + " — page " + number + " of " + doc.numPages,
          };
        } finally {
          doc.canvasFactory.destroy(canvas);
          page.cleanup();
        }
      }
      const preview = await poster(media.preview ?? await renderPage(1));
      const remainingPages = [];
      for (let number = 2; number <= doc.numPages; number++) {
        remainingPages.push(await poster(await renderPage(number), number - 1));
      }
      copyFileSync(path, join(dir, "document.pdf"));
      return { ...media, src: url("document.pdf"), pages: doc.numPages, preview, remainingPages };
    } finally {
      await task.destroy();
    }
  }
  const result =
    media.type === "pdf"
      ? await pdf()
      : media.type === "gallery"
        ? { type: "gallery", images: await Promise.all(media.images.map(poster)) }
        : { type: "image", ...(await poster(media)) };
  const words = entry.sections
    .flatMap((s) => [s.heading, ...s.blocks.map((b) => b.text ?? b.items.join(" "))])
    .concat(entry.title, entry.takeaway ?? "", media.summary ?? "")
    .join(" ")
    .trim()
    .split(/\s+/).length;
  const minutes = Math.ceil(words / 180 + (media.images?.length ?? 1) / 3);
  return {
    ...story,
    slug,
    minutes,
    media: result,
    ...(status === "draft" && { publishedAt: undefined, updatedAt: undefined }),
  };
}

// The release entry point never imports fixtures or switches modes via an environment variable.
export async function prepareBlog(entries, root, workspace, review = false) {
  const selected = selectPosts(entries, root);
  const eligible = review ? entries : selected;
  const cache = resolve(workspace, ".blog-cache");
  const target = resolve(workspace, "public/blog-media");
  mkdirSync(cache, { recursive: true });
  const output = mkdtempSync(join(cache, "media-"));
  const posts = [];
  for (const entry of eligible) posts.push(await prepare(entry, root, output));
  const marker = ".generated";
  if (existsSync(target)) {
    check(
      !lstatSync(target).isSymbolicLink() && existsSync(join(target, marker)),
      "Refusing to replace unmanaged public/blog-media",
    );
    rmSync(target, { recursive: true });
  }
  if (posts.length) {
    writeFileSync(join(output, marker), "");
    renameSync(output, target);
  } else rmSync(output, { recursive: true });
  writeFileSync(join(cache, "articles.json"), JSON.stringify({ review, posts }));
  console.log("Blog:", posts.length, review ? "local examples" : "published articles");
}
