import { blogPath, type Article } from "../../content/blog/types";
import { fullName } from "../../content/site";
import styles from "./blog.module.css";

export function BackLink({ portfolio = false }: { portfolio?: boolean }) {
  return (
    <a className={styles.back} href={portfolio ? "/" : blogPath}>
      <span aria-hidden="true">←</span>
      {portfolio ? "Back to Portfolio" : "Back to Blog"}
    </a>
  );
}

export function BlogHeader({ index = false }: { index?: boolean }) {
  return (
    <header className={styles.brand}>
      <span>{fullName} &nbsp;/&nbsp; Blog</span>
      {index && <BackLink portfolio />}
    </header>
  );
}

export function Headline({ title }: { title: string }) {
  return (
    <>
      {title}
      {!/[.?!…]$/.test(title) && (
        <span aria-hidden="true" className={styles.period}>
          .
        </span>
      )}
    </>
  );
}
export function Category({ post }: { post: Article }) {
  return (
    <div className={styles.category}>
      {post.category}
      <span> / {post.tags[0]}</span>
    </div>
  );
}
