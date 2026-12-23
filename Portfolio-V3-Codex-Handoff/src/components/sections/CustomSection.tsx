import type { site } from "../../content/site";
import styles from "./CustomSection.module.css";

export function CustomSection({ section }: { section: (typeof site.customSections)[number] }) {
  return (
    <section id={section.id} tabIndex={-1} className={styles.section} aria-labelledby={`${section.id}-title`}>
      <h2 id={`${section.id}-title`}>{section.title}</h2>
      {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </section>
  );
}
