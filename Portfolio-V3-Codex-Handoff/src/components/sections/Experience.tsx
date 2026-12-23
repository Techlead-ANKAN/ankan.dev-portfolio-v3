import { PlaybackScope } from "../PlaybackScope";
import { PreviewPlayer } from "../PreviewPlayer";
import { experienceHeading, experiences } from "../../content/experience";
import { hasPublicStudy, shortPeriod, usableMedia, visible } from "../../content/selectors";
import { ProjectLinks } from "../ProjectLinks";
import { site } from "../../content/site";
import styles from "./Experience.module.css";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 18 18 2M3 2h15v15" />
    </svg>
  );
}

export function Experience() {
  const entries = visible(experiences);
  return (
    <PlaybackScope as="section" id="experience" className={styles.experience} aria-labelledby="experience-title">
      <div className={styles.composition}>
        <h2 id="experience-title" className={styles.heading}>
          {experienceHeading}<span>.</span>
        </h2>
        {entries.map(entry => {
          const { slug, title, role, period, summary, study, preview, links } = entry;
          const published = hasPublicStudy(entry);
          const wholeCard = published && study?.cardLink;
          const Copy = wholeCard ? "a" : "div";
          const destination = `/experience/${slug}/`;
          const label = `${site.labels.caseStudy} — ${title}`;
          return (
            <article className={styles.entry} key={slug} aria-labelledby={`company-${slug}`}>
              <Copy
                className={styles.copy}
                href={wholeCard ? destination : undefined}
                aria-label={wholeCard ? label : undefined}
              >
                {period && <p className={styles.period} title={period}>{shortPeriod(period)}</p>}
                <div className={styles.company}>
                  <h3 id={`company-${slug}`}>{title}</h3>
                  {published && !wholeCard ? (
                    <a
                      href={destination}
                      aria-label={label}
                      className={styles.arrow}
                    >
                      <Arrow />
                    </a>
                  ) : study && (
                    <span aria-hidden="true" title={published ? undefined : site.labels.unavailable} className={styles.arrow}>
                      <Arrow />
                    </span>
                  )}
                </div>
                <p className={styles.role}>{role}</p>
                <p className={styles.summary}>{summary}</p>
              </Copy>
              <div className={styles.media}>
                {usableMedia(preview) ? (
                  <PreviewPlayer
                    id={`preview-${slug}`}
                    title={title}
                    media={preview}
                  />
                ) : site.labels.fallback}
              </div>
              <ProjectLinks links={links} className={styles.links} />
            </article>
          );
        })}
      </div>
    </PlaybackScope>
  );
}
