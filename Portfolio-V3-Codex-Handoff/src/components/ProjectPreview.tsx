"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Media } from "../content/types";
import { site } from "../content/site";
import { PlaybackScope } from "./PlaybackScope";
import { PreviewPlayer } from "./PreviewPlayer";
import styles from "./ProjectPreview.module.css";

export function ProjectPreview({ media, title, detail = false }: { media: Media; title: string; detail?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Keep the original player mounted. Isolate only siblings outside the dialog.
  useLayoutEffect(() => {
    if (!expanded) return;
    const button = toggle.current!;
    const background: HTMLElement[] = [];
    let branch: HTMLElement = panel.current!;
    while (branch.parentElement && branch !== document.body) {
      for (const node of branch.parentElement.children) {
        if (node !== branch && node instanceof HTMLElement && !node.inert) {
          node.inert = true;
          background.push(node);
        }
      }
      branch = branch.parentElement;
    }
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    button.focus({ preventScroll: true });
    return () => {
      root.style.overflow = overflow;
      background.forEach(node => { node.inert = false; });
      button.focus({ preventScroll: true });
    };
  }, [expanded]);

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (!expanded) return;
    if (event.key === "Escape") {
      event.preventDefault();
      setExpanded(false);
    }
    if (event.key !== "Tab") return;
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:enabled");
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  return (
    <PlaybackScope as="figure" className={detail ? `${styles.shell} ${styles.detail}` : styles.shell}>
      <div
        ref={panel}
        className={styles.window}
        role={expanded ? "dialog" : undefined}
        aria-modal={expanded || undefined}
        aria-label={expanded ? `${site.labels.preview} — ${title}` : undefined}
        onKeyDown={handleKey}
      >
        <div className={styles.picture} data-toolbar={detail && !expanded ? true : undefined}>
          <PreviewPlayer priority={detail} id="project-motion" title={title} media={media} replay />
        </div>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-haspopup={expanded ? undefined : "dialog"}
          onClick={() => setExpanded(open => !open)}
        >
          {expanded ? site.labels.close : site.labels.expand}
          <svg aria-hidden="true" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d={expanded ? "M2 2l14 14M2 16 16 2" : "M1 6V1h5m6 0h5v5M1 12v5h5m6 0h5v-5"} />
          </svg>
        </button>
      </div>
    </PlaybackScope>
  );
}
