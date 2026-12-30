"use client";
import { usePathname } from "next/navigation";
import { SectionRuler } from "../SectionRuler";
import { blogPath } from "../../content/blog/types";
import styles from "./BlogButton.module.css";

export function PortfolioNavigation({ initialIds }: { initialIds: string[] }) {
  const path = usePathname();
  if (path === "/blog" || path.startsWith(blogPath)) return null;
  return (
    <>
      <SectionRuler initialIds={initialIds} />
      <BlogButton />
    </>
  );
}

function BlogButton() {
  return (
    <a className={styles.link} href={blogPath}>
      Blog
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M2 18 18 2M5 2h13v13" />
      </svg>
    </a>
  );
}
