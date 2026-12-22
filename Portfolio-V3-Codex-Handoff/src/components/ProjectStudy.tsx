import type { Project, Study } from "../content/types";
import { studyMedia } from "../content/selectors";
import { StudyBack } from "./StudyBack";
import { StudyNotes } from "./CaseStudy";
import { ProjectPreview } from "./ProjectPreview";
import { ProjectLinks } from "./ProjectLinks";
import styles from "./ProjectStudy.module.css";

export function ProjectStudy({ project }: { project: Project & { study: Study } }) {
  const { slug, study, title, stack, links } = project;
  const media = studyMedia(project);
  const heading = study.heading ?? study.title;
  const dot = heading.endsWith(".");
  return (
    <article className={styles.study} data-study={slug}>
      <StudyBack project={slug} />
      {study.category && <p className={styles.category}>{study.category}</p>}
      <div className={styles.context}>
        {study.discipline && <p className={styles.discipline}>{study.discipline}</p>}
        <h1>{dot ? heading.slice(0, -1) : heading}{dot && <span>.</span>}</h1>
        <p className={styles.intro}>{study.intro}</p>
        <ul className={styles.stack}>
          {stack.map(item => <li key={item}>{item}</li>)}
        </ul>
        <ProjectLinks links={links} className={styles.links} />
      </div>
      {media && (
        <div className={styles.demo}>
          {study.exampleLabel && <p className={styles.example}>{study.exampleLabel}</p>}
          <ProjectPreview title={title} media={media} detail />
        </div>
      )}
      <StudyNotes sections={study.sections} />
    </article>
  );
}
