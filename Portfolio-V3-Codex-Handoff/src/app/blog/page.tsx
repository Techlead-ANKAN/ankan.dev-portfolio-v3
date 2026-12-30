import { articles, blogMetadata, blogSchema } from "../../lib/blog";
import { articlePath, cardSizes, firstImage } from "../../content/blog/types";
import { Filters, Picture } from "../../components/blog/Controls";
import { BlogHeader, Headline, Category } from "../../components/blog/Typography";
import styles from "../../components/blog/blog.module.css";

export const metadata = blogMetadata();

export default function Blog() {
  const topics = [...new Set(articles.map((post) => post.category))];
  const priority = ["FastAPI", "Databases", "Security", "Mindset"];
  const rank = (name: string) => (priority.includes(name) ? priority.indexOf(name) : priority.length);
  topics.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  return (
    <>
      {articles.length > 0 && (
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet={firstImage(articles[0].media).srcSet}
          imageSizes={cardSizes}
          fetchPriority="high"
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: blogSchema() }} />
      <BlogHeader index />
      <h1 className={styles.title}>
        <Headline title="Engineering notes" />
      </h1>
      {articles.length === 0 ? (
        <p className={styles.empty}>No articles published yet.</p>
      ) : (
        <Filters topics={topics} categories={articles.map((p) => p.category)}>
          {articles.map((post, index) => {
            const media = post.media;
            const badge =
              media.type === "pdf"
                ? "PDF 1/" + media.pages
                : media.type === "gallery"
                  ? "1/" + media.images.length
                  : null;
            return (
              <li key={post.slug} className={styles.card}>
                <Category post={post} />
                <h2>
                  <a href={articlePath(post.slug)}>
                    <span className={styles.cardTitle}>
                      <Headline title={post.title} />
                    </span>
                  </a>
                </h2>
                <p>{post.excerpt}</p>
                <div className={styles.preview}>
                  <Picture image={firstImage(media)} card eager={index === 0} />
                  {badge && <span className={styles.badge}>{badge}</span>}
                </div>
              </li>
            );
          })}
        </Filters>
      )}
    </>
  );
}
