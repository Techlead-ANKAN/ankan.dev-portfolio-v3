"use client";

import { Children, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cardSizes, type Article, type Poster } from "../../content/blog/types";
import styles from "./blog.module.css";

function subscribe(update: () => void) {
  window.addEventListener("blog-filter", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("blog-filter", update);
    window.removeEventListener("pageshow", update);
  };
}
const topic = () => new URLSearchParams(location.search).get("topic") || "";
export function Filters({
  topics,
  categories,
  children,
}: {
  topics: string[];
  categories: string[];
  children: ReactNode;
}) {
  // The static controls become operable once the URL subscription is live.
  const selection = useSyncExternalStore(subscribe, topic, () => null);
  const selected = selection ?? "";
  const visible = Children.toArray(children).filter((_, i) => !selected || categories[i] === selected);
  function select(value: string) {
    const url = new URL(location.href);
    if (value) url.searchParams.set("topic", value);
    else url.searchParams.delete("topic");
    history.replaceState(null, "", url);
    window.dispatchEvent(new Event("blog-filter"));
  }
  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter by category">
        {["", ...topics].map((name) => (
          <button
            key={name}
            disabled={selection === null}
            aria-pressed={selected === name}
            onClick={() => select(name)}
          >
            {name || "All"}
          </button>
        ))}
      </div>
      <p role="status" className={styles.sr}>
        {visible.length} {visible.length === 1 ? "article" : "articles"}
      </p>
      {visible.length ? (
        <ul className={styles.grid}>{visible}</ul>
      ) : (
        <div className={styles.empty}>
          No matching articles. <button onClick={() => select("")}>Clear filters</button>
        </div>
      )}
    </>
  );
}
export function CopyLink({ url }: { url: string }) {
  const [feedback, setFeedback] = useState("");
  const field = useRef<HTMLInputElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback("Link copied");
    } catch {
      setFeedback("Select and copy this URL");
    }
  }
  useEffect(() => {
    field.current?.select();
  }, [feedback]);
  return (
    <div className={styles.copy}>
      <button onClick={copy}>Copy link</button>
      <span role="status">{feedback}</span>
      {feedback && feedback !== "Link copied" && (
        <input
          aria-label="Article URL"
          ref={field}
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}
type Heading = { heading: string; id: string };
export function Contents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0].id);

  useEffect(() => {
    const targets = headings.map((h) => document.getElementById(h.id)!);
    let frame = 0;
    function measure() {
      frame = 0;
      // Several anchors can share the last scroll position on a tall display.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const linked = targets.find((el) => el.matches(":target"));
      const threshold = Math.min(80, window.innerHeight * 0.25);
      if (linked) {
        const top = linked.getBoundingClientRect().top;
        if (top >= -1 && (top <= threshold || (atEnd && top < window.innerHeight))) {
          setActive(linked.id);
          return;
        }
      }
      const current = atEnd && window.scrollY > 0
        ? targets.at(-1)
        : targets.findLast((el) => el.getBoundingClientRect().top <= threshold);
      setActive(current?.id ?? headings[0].id);
    }
    const update = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [headings]);
  const list = (
    <ol>
      {headings.map(({ heading, id }, i) => (
        <li key={id}>
          <a href={"#" + id} aria-current={active === id ? "location" : undefined}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {heading}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <nav className={styles.contents} aria-label="On this page">
      <div>
        <p>On this page</p>
        {list}
      </div>
      <details>
        <summary>On this page</summary>
        {list}
      </details>
    </nav>
  );
}
export function Picture({
  image,
  card = false,
  eager = false,
  full = false,
}: {
  image: Poster;
  card?: boolean;
  eager?: boolean;
  full?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className={styles.failure}>{image.alt}</span>;
  const sizes = card
    ? cardSizes
    : "(min-width: 540px) 432px, 90vw";
  // AVIF candidates and a WebP fallback are generated during static preparation. There is no image service at runtime.
  return (
    <picture>
      {!full && <source type="image/avif" srcSet={image.srcSet} sizes={sizes} />}
      <img
        ref={(node) => {
          if (node?.complete && node.currentSrc && !node.naturalWidth) setFailed(true);
        }}
        src={full ? image.original : image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        fetchPriority={eager ? "high" : "auto"}
        loading={eager || full ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
      />
    </picture>
  );
}
export function ArticleMedia({
  media,
  number,
  label,
}: {
  media: Article["media"];
  number: number;
  label: string;
}) {
  const slides = media.type === "image" ? [media]
    : media.type === "gallery" ? media.images
    : [media.preview, ...media.remainingPages];
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const image = slides[index];
  const pageable = media.type === "pdf" && slides.length > 1;
  function turnPage(step: number) {
    const next = index + step;
    if (next < 0 || next >= slides.length) return;
    setIndex(next);
    dialog.current?.scrollTo(0, 0);
  }
  const pager = pageable && (
    <div className={styles.pdfPager} role="group" aria-label="PDF pages">
      <button
        type="button"
        aria-label="Previous PDF page"
        aria-disabled={index === 0}
        onClick={() => turnPage(-1)}
      >
        <span aria-hidden="true">←</span>
      </button>
      <span role="status" aria-atomic="true">
        <span className={styles.sr}>Page </span>{index + 1} / {slides.length}
      </span>
      <button
        type="button"
        aria-label="Next PDF page"
        aria-disabled={index === slides.length - 1}
        onClick={() => turnPage(1)}
      >
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
  return (
    <section
      id="media"
      className={styles.media}
      onKeyDown={(event) => {
        if (!pageable || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        turnPage(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className={styles.caption}>
        <h2>
          {String(number).padStart(2, "0")} &nbsp; {label} &nbsp; / &nbsp; LinkedIn
        </h2>
        <button
          ref={trigger}
          onClick={() => {
            setExpanded(true);
            dialog.current?.showModal();
          }}
        >
          Expand <span aria-hidden="true">↗</span>
        </button>
        <noscript>
          <a href={image.original}>Full size</a>
        </noscript>
      </div>
      <div className={styles.frame}>
        <Picture key={image.src} image={image} />
        {pager}
      </div>
      {media.type === "gallery" && (
        <>
          <div className={styles.slides}>
            <button disabled={index === 0} onClick={() => setIndex(index - 1)}>
              Previous
            </button>
            <span role="status">
              {index + 1} / {slides.length}
            </span>
            <button disabled={index === slides.length - 1} onClick={() => setIndex(index + 1)}>
              Next
            </button>
          </div>
          <noscript>
            <ol start={2}>
              {slides.slice(1).map((p) => (
                <li key={p.src}>
                  <a href={p.original}>
                    <Picture image={p} />
                  </a>
                </li>
              ))}
            </ol>
          </noscript>
        </>
      )}
      {media.type === "pdf" && (
        <div className={styles.document}>
          <h3>
            {media.title} · {media.pages} {media.pages === 1 ? "page" : "pages"}
          </h3>
          <p>{media.summary}</p>
          <a href={media.src}>Open PDF</a>
          <a href={media.src} download>
            Download PDF
          </a>
        </div>
      )}
      <dialog
        aria-label={label}
        ref={dialog}
        onClose={() => {
          setExpanded(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className={styles.dialogTools}>
          <button onClick={() => dialog.current?.close()}>Close ×</button>
          {expanded && pager}
        </div>
        {expanded && <Picture key={image.src} image={image} full />}
      </dialog>
    </section>
  );
}
