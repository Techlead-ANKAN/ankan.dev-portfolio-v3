import type { Experience, Study } from "../content/types";
import { shortPeriod, studyMedia } from "../content/selectors";
import { StudyBack } from "./StudyBack";
import { PlaybackScope } from "./PlaybackScope";
import { StudyMotion } from "./StudyMotion";
import { ProjectLinks } from "./ProjectLinks";
import styles from "./CaseStudy.module.css";

function flowClass(study: Study) {
  if (study.flow) return `${styles.media} ${styles.vertical}`;
  return study.media?.aspectRatio ? `${styles.media} ${styles.captioned}` : styles.media;
}

export function CaseStudy({ entry }: { entry: Experience & { study: Study } }) {
  const { slug, title, period, role, summary, study } = entry;
  const media = studyMedia(entry);
  const heading = study.heading ?? study.title;
  const longHeading = heading.split(/\s+/).some(word => word.length > 10);
  const player = media && <StudyMotion media={media} title={study.title} flow={study.flow} />;
  return (
    <article className={styles.study} data-study={slug}>
      <StudyBack />
      <p className={styles.period}>
        {study.companyName ?? title}{period && <span title={period}> / {shortPeriod(period)}</span>}
      </p>
      <div className={styles.context}>
        <p className={styles.role}>{role}</p>
        <h1 className={longHeading ? styles.longHeading : undefined}>{heading.replace(/\.$/, "")}<span>.</span></h1>
        <p className={styles.summary}>{summary} {study.verification}</p>
        <ProjectLinks links={entry.links} className={styles.links} />
      </div>
      {media && (
        <PlaybackScope as="figure" className={flowClass(study)}>
          {study.media?.aspectRatio && !study.flow ? (
            <>
              <div className={styles.frame} style={{ aspectRatio: study.media.aspectRatio }}>
                {player}
              </div>
              {study.media.caption && <figcaption>{study.media.caption}</figcaption>}
            </>
          ) : player}
        </PlaybackScope>
      )}
      <StudyNotes sections={study.sections} />
    </article>
  );
}

export function StudyNotes({ sections }: Pick<Study, "sections">) {
  return (
    <div className={styles.notes}>
      {sections.map(row => (
        <section key={row.title}>
          <h2>{row.title}</h2>
          <p>{row.caption ?? row.text}</p>
        </section>
      ))}
    </div>
  );
}
