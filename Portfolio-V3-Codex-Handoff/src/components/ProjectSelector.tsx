"use client";

import { useRef, type KeyboardEvent } from "react";
import { site } from "../content/site";
import { selectedProject, type projectOptions } from "../content/selectors";
import { chooseProject, projectDetailHref, usePageSearch } from "./usePageSearch";
import { Arrow, ProjectLinks } from "./ProjectLinks";
import { ProjectPreview } from "./ProjectPreview";
import styles from "./sections/SelectedWork.module.css";

type Options = ReturnType<typeof projectOptions>;

export function ProjectSelector({ items, defaultSlug }: { items: Options; defaultSlug: string }) {
  const list = useRef<HTMLDivElement>(null);
  const search = usePageSearch();
  const selected = selectedProject(items, new URLSearchParams(search).get("project"), defaultSlug);
  if (!selected) return null;

  function navigate(event: KeyboardEvent, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowDown": case "ArrowRight": next = (index + 1) % items.length; break;
      case "ArrowUp": case "ArrowLeft": next = (index + items.length - 1) % items.length; break;
      case "Home": next = 0; break;
      case "End": next = items.length - 1; break;
      default: return;
    }
    event.preventDefault();
    list.current?.querySelectorAll("button")[next].focus();
    chooseProject(items[next].slug);
  }

  const { slug, title, summary, stack, preview, links, studyPath } = selected;
  return (
    <>
      <div ref={list} role="tablist" aria-orientation="vertical" aria-labelledby="work-title" className={styles.list}>
        {items.map((item, index) => (
          <button
            key={item.slug}
            id={`project-${item.slug}`}
            type="button"
            role="tab"
            aria-selected={item.slug === slug}
            aria-controls="project-panel"
            tabIndex={item.slug === slug ? 0 : -1}
            onClick={() => chooseProject(item.slug)}
            onKeyDown={event => navigate(event, index)}
          >
            {item.title}
            <Arrow />
          </button>
        ))}
      </div>
      <div role="tabpanel" id="project-panel" aria-labelledby={`project-${slug}`} className={styles.panel}>
        <h3 className={styles.previewLabel}>{site.labels.preview}</h3>
        {preview ? (
          <ProjectPreview key={slug} media={preview} title={title} />
        ) : (
          <div className={styles.textPreview}>
            <h4>{title}</h4>
            <p>{summary}</p>
          </div>
        )}
        <div className={preview ? styles.caption : undefined}>
          {preview && <p>{summary}</p>}
          <ul className={styles.stack}>{stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
        </div>
        <ProjectLinks links={links} className={styles.links} />
        {studyPath && (
          <a className={styles.studyLink} href={projectDetailHref(studyPath, search)}>
            {site.labels.caseStudy}<Arrow />
          </a>
        )}
      </div>
    </>
  );
}
