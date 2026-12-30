import { cpSync, mkdirSync, mkdtempSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { prepareBlog } from "./blog-content.mjs";
import { posts } from "../src/content/blog/posts.ts";
import { gallery, samples } from "./fixtures/blog.ts";

// Static review in a separate directory. Never copy credentials or replace the release export.
const root = mkdtempSync(join(tmpdir(), "portfolio-blog-"));
for (const item of ["src", "tools", "public", "package.json", "tsconfig.json", "next.config.ts"]) {
  cpSync(item, join(root, item), {
    recursive: true,
    filter: (path) =>
      !["public/blog-media", "src/content/blog/media"].some((p) => resolve(path) === resolve(p)),
  });
}
symlinkSync(resolve("node_modules"), join(root, "node_modules"), "junction");
const extra = process.argv.includes("--gallery");
const own = process.argv.includes("--drafts");
const entries = own ? posts : extra ? [...samples, gallery] : samples;
await prepareBlog(
  entries,
  resolve(own ? "src/content/blog/media" : "../Reference/Blog Page/media"),
  root,
  true,
);
const run = (...args) => {
  const child = spawnSync(process.execPath, args, {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY: "", VERCEL_ENV: "" },
  });
  if (child.status !== 0) throw Error("Review failed at " + args[0]);
};
run("node_modules/next/dist/bin/next", "build", "--webpack");
run("tools/finalize-export.mjs");
run("tools/social.mjs");
const dir = "artifacts/review/notes";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, own ? "drafts-root.txt" : extra ? "gallery-root.txt" : "root.txt"), root);
console.log("Isolated export", root);
if (!process.argv.includes("--build-only"))
  run(
    "node_modules/sirv-cli/bin.js",
    "out",
    "--host",
    "127.0.0.1",
    "--port",
    own ? "4213" : extra ? "4212" : "4211",
  );
