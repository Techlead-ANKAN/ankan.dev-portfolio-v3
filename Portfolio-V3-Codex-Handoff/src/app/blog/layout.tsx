import type { ReactNode } from "react";
import styles from "../../components/blog/blog.module.css";

export default function Layout({ children }: { children: ReactNode }) {
  return <div className={styles.shell}>{children}</div>;
}
