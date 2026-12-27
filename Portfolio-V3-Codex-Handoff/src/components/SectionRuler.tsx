"use client";

import { projectReturnHref, usePageSearch } from "./usePageSearch";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { contact } from "../content/contact";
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

// Render working anchors in the static HTML, then observe changes to the document.
function useSections(initialIds: string[], fixed?: string) {
  const ruler = useRef<HTMLElement>(null);
  const [ids, setIds] = useState(initialIds);
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (fixed) return;
    const main = document.getElementById("main")!;
    let sections: HTMLElement[] = [];
    let frame = 0;

    // Read geometry once per frame. Native fragment navigation and history
    // restoration feed the same measurement as touch, wheel and keyboard scrolling.
    function measure() {
      frame = 0;
      if (!sections.length) return;
      // On short screens keep the ruler in Home's reserved space until it
      // reaches the bottom edge. The rest of the page uses native sticky positioning.
      const overflow = sections[0].getBoundingClientRect().bottom - innerHeight;
      if (ruler.current) {
        ruler.current.style.translate = overflow > 0 ? `0 ${overflow}px` : "";
      }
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

    // Changes within a panel (playback, validation, project switches) do
    // not change navigation. ResizeObserver already covers layout changes.
    const containsSection = (node: Node) => node instanceof Element &&
      (node.matches("section[id]") || node.querySelector("section[id]"));
    const changes = new MutationObserver(records => {
      if (records.some(record => Array.from(record.addedNodes).some(containsSection) ||
          Array.from(record.removedNodes).some(containsSection))) discover();
    });
    changes.observe(main, { childList: true, subtree: true });
    discover();
    // A reload during the splash can leave WebKit at the top even though
    // the address still names a section. Preserve native history restoration
    // and only recover an unapplied initial fragment.
    const initialHash = location.hash;
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    let restoreFrame = 0;
    function restoreFragment() {
      if (navigation?.type === "back_forward") return;
      restoreFrame = requestAnimationFrame(() => {
        if (scrollY > 1 || location.hash !== initialHash) return;
        const target = sections.find(section => "#" + section.id === initialHash);
        if (target && target !== sections[0]) target.scrollIntoView({ block: "start" });
      });
    }
    if (document.readyState === "complete") restoreFragment();
    else window.addEventListener("load", restoreFragment, { once: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("pageshow", schedule);
    return () => {
      changes.disconnect();
      sizes.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(restoreFrame);
      window.removeEventListener("load", restoreFragment);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [fixed]);

  return { ids: fixed ? initialIds : ids, active: fixed ?? active, ruler };
}

function ContactToggle() {
  const [expanded, setExpanded] = useState(false);
  return (
    <button type="button" className={styles.toggle} aria-expanded={expanded} aria-controls="section-links"
      onClick={() => {
        setExpanded(true);
        requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>("#section-links a")?.focus());
      }}>
      {contact.allSections}
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
        <path d="M0 0h6v6H0zm10 0h6v6h-6zM0 10h6v6H0zm10 0h6v6h-6z" />
      </svg>
    </button>
  );
}

export function SectionRuler({ initialIds }: { initialIds: string[] }) {
  const path = usePathname();
  const search = usePageSearch();
  const project = path.startsWith("/projects/") ? path.split("/")[2] : undefined;
  const fixed = project ? "projects" : path.startsWith("/experience/") ? "experience" : undefined;
  const { ids, active, ruler } = useSections(initialIds, fixed);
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
    if (box.left < 0) nav.scrollBy(box.left - 8, 0);
    if (box.right > nav.clientWidth) nav.scrollBy(box.right - nav.clientWidth + 8, 0);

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
  }, [active, ruler]);

  return (
    <nav ref={ruler} className={styles.ruler} aria-label={site.labels.sections} data-sticky={ids.length > 1}>
      <div className={styles.track}>
        <Scale />
        <ul id="section-links" className={styles.items}>
          {site.navigation.map(({ id, label }) => (
            <li key={id}>
              {ids.includes(id) ? (
                <a href={project && id === "projects" ? projectReturnHref(project, search) : `/${path === "/" ? search : ""}#${id}`}
                  aria-current={id === active ? "location" : undefined}>
                  {id === active && <span ref={marker} className={styles.marker} aria-hidden="true" />}
                  {label}
                </a>
              ) : (
                <span aria-disabled="true" title={site.labels.unavailable}>{label}</span>
              )}
            </li>
          ))}
        </ul>
        {active === "contact" && <ContactToggle />}
      </div>
    </nav>
  );
}
