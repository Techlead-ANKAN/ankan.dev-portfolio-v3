"use client";

import { useEffect, useRef, useState } from "react";
import { PreviewPlayer } from "../PreviewPlayer";
import { experienceHeading, experiences } from "../../content/experience";
import { visible } from "../../content/selectors";
import { site } from "../../content/site";
import styles from "./Experience.module.css";

function shortPeriod(period: string) {
  return period.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b/g, "$1");
}

export function Experience() {
  const entries = visible(experiences);
  const section = useRef<HTMLElement>(null);
  const [sectionVisible, setVisible] = useState(false);

  useEffect(() => {
    // The two previews share visibility, never transport controls.
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio > 0;
      update();
    }, { threshold: [0, 0.001] });
    observer.observe(section.current!);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <section ref={section} id="experience" className={styles.experience} aria-labelledby="experience-title">
      <div className={styles.composition}>
        <h2 id="experience-title" className={styles.heading}>
          {experienceHeading}<span>.</span>
        </h2>
        {entries.map(({ slug, title, role, period, summary, study, preview }) => (
          <article className={styles.entry} key={slug} aria-labelledby={`company-${slug}`}>
            <div className={styles.copy}>
              {period && <p className={styles.period} title={period}>{shortPeriod(period)}</p>}
              <div className={styles.company}>
                <h3 id={`company-${slug}`}>{title}</h3>
                {study && (
                  <span
                    role="link"
                    aria-label={`${site.labels.caseStudy} — ${title}`}
                    aria-disabled="true"
                    title={site.labels.unavailable}
                    className={styles.arrow}
                  >
                    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2 18 18 2M3 2h15v15" />
                    </svg>
                  </span>
                )}
              </div>
              <p className={styles.role}>{role}</p>
              <p className={styles.summary}>{summary}</p>
            </div>
            <div className={styles.media}>
              {preview ? (
                <PreviewPlayer
                  id={`preview-${slug}`}
                  title={title}
                  media={preview}
                  visible={sectionVisible}
                />
              ) : site.labels.fallback}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
