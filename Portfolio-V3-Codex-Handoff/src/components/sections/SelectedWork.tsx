import { projects, work } from "../../content/projects";
import { projectOptions } from "../../content/selectors";
import { site } from "../../content/site";
import { ProjectSelector } from "../ProjectSelector";
import styles from "./SelectedWork.module.css";

export function SelectedWork() {
  const items = projectOptions(projects);
  const dot = work.title.endsWith(".");
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="work-title" className={styles.work}>
      <div className={styles.composition}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>{work.eyebrow}</p>
          <h2 id="work-title">
            {dot ? work.title.slice(0, -1) : work.title}{dot && <span>.</span>}
          </h2>
          <p>{work.intro}</p>
        </header>
        {items.length ? (
          <>
            <ProjectSelector items={items} defaultSlug={work.defaultSlug} />
            <noscript>
              {items.map(item => (
                <article key={item.slug} className={styles.staticProject}>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <p>{item.stack.join(" · ")}</p>
                  {item.preview && <p>{item.preview.description}</p>}
                  {item.links.map(link => <a key={link.url} href={link.url}>{link.label}</a>)}
                  {item.studyPath && <a href={item.studyPath}>{site.labels.caseStudy}</a>}
                </article>
              ))}
            </noscript>
          </>
        ) : <p>{work.empty}</p>}
      </div>
    </section>
  );
}
