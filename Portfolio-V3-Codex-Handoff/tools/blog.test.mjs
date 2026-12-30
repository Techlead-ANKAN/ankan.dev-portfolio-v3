import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { samples, gallery } from "./fixtures/blog.ts";
import { prepareBlog, selectPosts } from "./blog-content.mjs";

const root = resolve("../Reference/Blog Page/media");
const timestamp = (offset) => new Date(offset).toISOString();
const entries = samples.map((s, i) => ({ ...s, status: "published", publishedAt: timestamp(i * 1000) }));
const testDir = () => {
  const dir = mkdtempSync(join(tmpdir(), "blog-check-"));
  mkdirSync(join(dir, "public"));
  return dir;
};

test("LinkedIn posts and official short links require HTTPS and an exact host", () => {
  const validate = (linkedinUrl) => selectPosts([{ ...entries[0], linkedinUrl }], root);
  for (const url of [
    "https://www.linkedin.com/posts/author_activity-123/?utm_source=share",
    "https://linkedin.com/feed/update/urn:li:activity:123/",
    "https://lnkd.in/p/dQmphs8g",
    "https://lnkd.in/ab-CD_12",
  ]) {
    assert.equal(validate(url)[0].linkedinUrl, url);
  }
  for (const url of [
    "http://lnkd.in/p/abc",
    "http://www.linkedin.com/posts/abc",
    "javascript:alert(1)",
    "https://example.org/p/abc",
    "https://lnkd.in.example.org/p/abc",
    "https://lnkd.in@example.org/p/abc",
    "https://lnkd.in:8443/p/abc",
    "https://lnkd.in/p/",
    "https://lnkd.in/p/abc/extra",
    "https://linkedin.com/in/profile",
  ]) {
    assert.throws(() => validate(url), /Expected an HTTPS LinkedIn post URL/, url);
  }
});

test("Publication counts, scheduling, drafts, tie breaking and invalid inputs", () => {
  for (const count of [0, 1, 2, 3, 4, 6]) {
    const group = entries.slice(0, count);
    assert.deepEqual(selectPosts(group, root), [...group].reverse());
  }
  assert.equal(selectPosts(samples, root).length, 0);
  assert.equal(selectPosts(entries, root, 3000).length, 4);
  const tied = entries.map((p) => ({ ...p, publishedAt: timestamp(0) }));
  assert.deepEqual(
    selectPosts(tied, root).map((p) => p.slug),
    tied.map((p) => p.slug).sort(),
  );
  const first = entries[0];
  assert.throws(() => selectPosts([first, first], root), /duplicate slug/);
  for (const change of [
    { slug: "../x" },
    { author: "" },
    { status: "public" },
    { tags: [] },
    { sections: [] },
    { publishedAt: undefined },
    { sections: [first.sections[0], first.sections[0]] },
    { publishedAt: "2000-02-31T10:00:00Z" },
    { publishedAt: "2000-01-01T00:00" },
    { linkedinUrl: "https://linkedin.com.evil.invalid/posts/test" },
    { media: { ...first.media, src: "Deletion.png" } },
    { media: { ...first.media, src: "../deletion.png" } },
    { media: { ...first.media, alt: "" } },
    { media: { ...gallery.media, images: gallery.media.images.slice(0, 1) } },
  ])
    assert.throws(() => selectPosts([{ ...first, ...change }], root), /Blog /);
});

test("PDF without a supplied render generates a contained preview. A later empty build clears managed assets", async () => {
  const entry = structuredClone(entries.at(-1));
  delete entry.media.preview;
  const dir = testDir();
  await prepareBlog(
    [entry, samples[0], { ...entries[1], publishedAt: timestamp(Date.now() + 86400000) }],
    root,
    dir,
  );
  const data = JSON.parse(readFileSync(join(dir, ".blog-cache/articles.json"), "utf8"));
  assert.equal(data.posts.length, 1);
  const { media } = data.posts[0];
  assert.equal(media.pages, 4);
  assert(media.preview.width > 0 && media.preview.height > 0);
  assert(existsSync(join(dir, "public", media.preview.src)));
  const pages = [media.preview, ...media.remainingPages];
  assert.equal(pages.length, media.pages);
  assert.equal(new Set(pages.map((p) => p.original)).size, media.pages);
  for (const [i, page] of pages.entries()) {
    assert.equal(page.alt, media.title + " — page " + (i + 1) + " of 4");
    assert(existsSync(join(dir, "public", page.src)));
    assert(existsSync(join(dir, "public", page.original)));
  }
  assert.deepEqual(
    readdirSync(join(dir, "public/blog-media")).filter((s) => s !== ".generated"),
    [entry.slug],
  );
  await prepareBlog([], root, dir);
  assert(!existsSync(join(dir, "public/blog-media")));
});

test("Never remove unmanaged files", async () => {
  const dir = testDir();
  mkdirSync(join(dir, "public/blog-media"));
  await assert.rejects(prepareBlog([], root, dir), /unmanaged/);
});
