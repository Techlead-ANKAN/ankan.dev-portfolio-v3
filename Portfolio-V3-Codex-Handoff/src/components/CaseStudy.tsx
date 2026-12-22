import type { Experience, Study } from "../content/types";
import { shortPeriod, studyMedia } from "../content/selectors";
import { site } from "../content/site";
import { PlaybackScope } from "./PlaybackScope";
import { StudyMotion } from "./StudyMotion";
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
      {/* Full document navigation preserves native fragment focus and works without hydration. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className={styles.back} href="/#experience">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M9 3.5 1.5 11 9 18.5M2 11h19" />
        </svg>
        {site.labels.backExperience}
      </a>
      <p className={styles.period}>
        {study.companyName ?? title}{period && <span title={period}> / {shortPeriod(period)}</span>}
      </p>
      <div className={styles.context}>
        <p className={styles.role}>{role}</p>
        <h1 className={longHeading ? styles.longHeading : undefined}>{heading}<span>.</span></h1>
        <p className={styles.summary}>{summary} {study.verification}</p>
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
      <div className={styles.notes}>
        {study.sections.map(row => (
          <section key={row.title}>
            <h2>{row.title}</h2>
            <p>{row.caption ?? row.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
