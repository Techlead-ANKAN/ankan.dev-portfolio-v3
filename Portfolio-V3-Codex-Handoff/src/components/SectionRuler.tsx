"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "../content/site";
import styles from "./SectionRuler.module.css";

function Scale() {
  return (
    <svg aria-hidden="true" className={styles.scale} viewBox="0 0 100 20" preserveAspectRatio="none">
      {Array.from({ length: 101 }, (_, x) => (
        <path
          key={x}
          className={x % 5 === 0 ? styles.major : undefined}
          d={`M${x} 0v${x % 5 === 0 ? 20 : 10}`}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

// The export has one real destination today. Discover further sections as they mount.
function useSections() {
  const [ids, setIds] = useState(["home"]);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const main = document.getElementById("main")!;
    let sections: HTMLElement[] = [];
    let frame = 0;

    // Read geometry once per frame. Native fragment navigation and history
    // restoration feed the same measurement as touch, wheel and keyboard scrolling.
    function measure() {
      frame = 0;
      if (!sections.length) return;
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      const current = atEnd ? sections.at(-1) :
        sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * 0.4);
      setActive((current ?? sections[0]).id);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    const sizes = new ResizeObserver(schedule);
    function discover() {
      sections = Array.from(main.querySelectorAll<HTMLElement>("section[id]"))
        .filter(section => site.navigation.some(item => item.id === section.id));
      const next = sections.map(section => section.id);
      setIds(previous => next.join(" ") === previous.join(" ") ? previous : next);
      sizes.disconnect();
      sections.forEach(section => sizes.observe(section));
      schedule();
    }

    const changes = new MutationObserver(discover);
    changes.observe(main, { childList: true, subtree: true });
    discover();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("pageshow", schedule);
    return () => {
      changes.disconnect();
      sizes.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, []);

  return { ids, active };
}

export function SectionRuler() {
  const { ids, active } = useSections();
  const ruler = useRef<HTMLElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const previous = useRef<HTMLAnchorElement | null>(null);

  useLayoutEffect(() => {
    const nav = ruler.current;
    const pin = marker.current;
    const link = pin?.closest("a");
    if (!nav || !pin || !link) return;

    const from = previous.current;
    previous.current = link;
    const box = link.getBoundingClientRect();
    // Reveal the active label without scrolling the document or moving focus.
    if (box.left < 0) nav.scrollLeft += box.left - 8;
    if (box.right > nav.clientWidth) nav.scrollLeft += box.right - nav.clientWidth + 8;

    if (!from?.isConnected || from === link || !site.motion.enabled ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = from.getBoundingClientRect();
    const end = link.getBoundingClientRect();
    const offset = start.left + start.width / 2 - end.left - end.width / 2;
    const movement = pin.animate(
      [{ transform: `translateX(${offset}px)` }, { transform: "translateX(0)" }],
      { duration: site.motion.transitionMs, easing: "ease-out" },
    );
    return () => movement.cancel();
  }, [active]);

  return (
    <nav ref={ruler} className={styles.ruler} aria-label={site.labels.sections} data-sticky={ids.length > 1}>
      <div className={styles.track}>
        <Scale />
        <ul className={styles.items}>
          {site.navigation.map(({ id, label }) => (
            <li key={id}>
              {ids.includes(id) ? (
                <a href={`/#${id}`} aria-current={id === active ? "location" : undefined}>
                  {id === active && <span ref={marker} className={styles.marker} aria-hidden="true" />}
                  {label}
                </a>
              ) : (
                <span aria-disabled="true" title={site.labels.unavailable}>{label}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
