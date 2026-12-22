"use client";

import { site } from "../content/site";
import { projectReturnHref, usePageSearch } from "./usePageSearch";
import styles from "./CaseStudy.module.css";

export function StudyBack({ project }: { project?: string }) {
  const search = usePageSearch();
  // Full document navigation restores native fragment focus, including without script.
  return (
    <a className={styles.back} href={project ? projectReturnHref(project, search) : "/#experience"}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M9 3.5 1.5 11 9 18.5M2 11h19" />
      </svg>
      {project ? site.labels.backProjects : site.labels.backExperience}
    </a>
  );
}
