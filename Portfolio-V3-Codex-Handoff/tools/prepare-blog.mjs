import { posts } from "../src/content/blog/posts.ts";
import { prepareBlog } from "./blog-content.mjs";

await prepareBlog(posts, "src/content/blog/media", process.cwd());
