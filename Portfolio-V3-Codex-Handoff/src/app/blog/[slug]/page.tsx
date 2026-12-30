import { notFound } from "next/navigation";
import { absolute } from "../../../content/seo";
import { articlePath, type Block } from "../../../content/blog/types";
import { articles, blogMetadata, blogSchema, findArticle } from "../../../lib/blog";
import { CopyLink, ArticleMedia, Contents } from "../../../components/blog/Controls";
import { BlogHeader, BackLink, Headline, Category } from "../../../components/blog/Typography";
import styles from "../../../components/blog/blog.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.length
    ? articles.map(({ slug }) => ({ slug }))
    : [{ slug: "__no-published-studies__" }];
}
export async function generateMetadata({ params }: Props) {
  const post = findArticle((await params).slug);
  if (!post) notFound();
  return blogMetadata(post);
}
function BodyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "code":
      return (
        <pre tabIndex={0} role="region" aria-label={block.language + " code"}>
          <span>{block.language}</span>
          <code>{block.text}</code>
        </pre>
      );
    case "list":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return <blockquote>{block.text}</blockquote>;
    default:
      return <p>{block.text}</p>;
  }
}
function DateLabel({ value }: { value: string }) {
  return (
    <time dateTime={value}>
      {new Date(value.slice(0, 10)).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })}
    </time>
  );
}
export default async function Page({ params }: Props) {
  const post = findArticle((await params).slug);
  if (!post) notFound();
  const next = articles[articles.indexOf(post) + 1];
  const headings = post.sections.map(({ heading, id }) => ({ heading, id }));
  headings.push({
    heading:
      post.media.type === "gallery"
        ? "Post images"
        : post.media.type === "pdf"
          ? "Post PDF"
          : "Post image",
    id: "media",
  });
  return (
    <article className={styles.article}>
      <BlogHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: blogSchema(post) }} />
      <div className={styles.tools}>
        <BackLink />
        <CopyLink url={absolute(articlePath(post.slug))} />
      </div>
      <Category post={post} />
      <h1>
        <Headline title={post.title} />
      </h1>
      <div className={styles.byline}>
        <span>{post.author}</span>
        {post.publishedAt && <DateLabel value={post.publishedAt} />}
        {post.updatedAt && (
          <span>
            Updated <DateLabel value={post.updatedAt} />
          </span>
        )}
        <span>{post.minutes} min read</span>
      </div>
      <div className={styles.reading}>
        {post.sections.length > 1 && <Contents headings={headings} />}
        <div className={styles.prose}>
          {post.sections.map(({ heading, id, blocks }, index) => (
            <section key={id}>
              <h2 id={id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {heading}
              </h2>
              {blocks.map((block, i) => (
                <BodyBlock key={i} block={block} />
              ))}
            </section>
          ))}
          {post.takeaway && <p className={styles.takeaway}>{post.takeaway}</p>}
        </div>
      </div>
      <ArticleMedia media={post.media} number={headings.length} label={headings.at(-1)!.heading} />
      {post.linkedinUrl && (
        <a className={styles.source} href={post.linkedinUrl}>
          View on LinkedIn ↗
        </a>
      )}
      {next && (
        <a className={styles.next} href={articlePath(next.slug)}>
          <span>Next article</span>
          {next.title}
          <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  );
}
