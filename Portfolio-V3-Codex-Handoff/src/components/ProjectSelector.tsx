"use client";

import { useRef, type KeyboardEvent } from "react";
import { site } from "../content/site";
import { selectedProject, type projectOptions } from "../content/selectors";
import { chooseProject, usePageSearch } from "./usePageSearch";
import { ProjectPreview } from "./ProjectPreview";
import styles from "./sections/SelectedWork.module.css";

type Options = ReturnType<typeof projectOptions>;

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 17 17 3M3 3h14v14" />
    </svg>
  );
}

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

  const { slug, title, summary, stack, preview, links } = selected;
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
        {links.length > 0 && (
          <div className={styles.links}>
            {links.map(link => <a key={link.label} href={link.url}>{link.label}<Arrow /></a>)}
          </div>
        )}
      </div>
    </>
  );
}
