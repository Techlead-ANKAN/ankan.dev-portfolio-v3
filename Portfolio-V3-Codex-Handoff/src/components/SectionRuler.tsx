"use client";

import { projectReturnHref, usePageSearch } from "./usePageSearch";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { contact } from "../content/contact";
import { site } from "../content/site";
import { developerStack } from "./developerStack";
import { scrollAssist } from "./scrollAssist";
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
    const stack = developerStack(main);
    const assist = scrollAssist();
    const listeners = new AbortController();
    const { signal } = listeners;
    let reading = false;
    let previousY = scrollY;
    let frame = 0;
    const navElement = ruler.current;

    function release(nav: HTMLElement) {
      stack.clear();
      if (!nav.hasAttribute("data-tracking")) return;
      nav.removeAttribute("data-tracking");
      nav.querySelectorAll("li a").forEach(link => {
        if (link instanceof HTMLElement) link.style.removeProperty("--offset");
      });
    }

    // Read geometry once per frame. Native fragment navigation and history
    // restoration feed the same measurement as touch, wheel and keyboard scrolling.
    function measure() {
      frame = 0;
      const nav = ruler.current;
      if (!nav) return;
      if (!sections.length) return release(nav);
      const height = innerHeight;
      const rail = nav.getBoundingClientRect().height;
      const bounds = sections.map(section => section.getBoundingClientRect());
      const overflow = bounds[0].bottom - height;
      const end = scrollY > 0 && scrollY + height >= document.documentElement.scrollHeight - 1;
      const current = end ? sections.length - 1 : bounds.findLastIndex(box => box.top <= height * 0.4);
      const next = bounds.findIndex(box => box.top > 1);
      const back = next - 1;
      const span = next > 0 ? Math.min(height, bounds[next].top - bounds[back].top) : 0;
      const travel = next > 0 ? span - bounds[next].top : 0;
      const width = document.documentElement.clientWidth;

      const tracking = travel > 1 && !end && !nav.inert && !reading &&
        !stack.reduced.matches && site.motion.enabled;
      const progress = span ? travel / span : 0;
      const index = Math.max(0, current);
      const links = nav.querySelectorAll<HTMLAnchorElement>("li a");
      const centers = tracking ? Array.from(links, link => {
        const rect = link.getBoundingClientRect();
        return rect.left + rect.width / 2;
      }) : [];

      // Moving the sticky inset keeps short Home's original clear space.
      // A translated last child would artificially extend the scroll range.
      nav.style.bottom = overflow > 0 ? `-${overflow}px` : "";
      setActive(sections[index].id);
      if (tracking && centers.length === sections.length) {
        const target = centers[back] + (centers[next] - centers[back]) * progress;
        if (!nav.hasAttribute("data-tracking")) {
          nav.querySelector("[aria-current] span")?.getAnimations().forEach(a => a.cancel());
          nav.dataset.tracking = "";
          // The collapsed phone Contact ruler just revealed its other anchors.
          if (centers.includes(0)) schedule();
        }
        // Both positions must be correct during React's aria-current handoff.
        links[back].style.setProperty("--offset", target - centers[back] + "px");
        links[next].style.setProperty("--offset", target - centers[next] + "px");
        stack.paint(sections[back], sections[next], progress, travel,
          -bounds[back].top - travel, rail, width, bounds[next].height);
      } else release(nav);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    function refresh() {
      assist.cancel();
      schedule();
    }
    const sizes = new ResizeObserver(refresh);
    function discover() {
      sections = Array.from(main.querySelectorAll<HTMLElement>("section[id]"))
        .filter(section => site.navigation.some(item => item.id === section.id));
      const next = sections.map(section => section.id);
      setIds(previous => next.join(" ") === previous.join(" ") ? previous : next);
      sizes.disconnect();
      if (navElement) sizes.observe(navElement);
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
    const modal = new MutationObserver(refresh);
    if (ruler.current) modal.observe(ruler.current, { attributes: true, attributeFilter: ["inert"] });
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
    window.addEventListener("scroll", () => {
      previousY = scrollY;
      schedule();
    }, { passive: true, signal });
    for (const type of ["resize", "hashchange", "popstate", "pageshow", "pagehide", "pointerdown", "touchstart"]) {
      window.addEventListener(type, refresh, { passive: true, signal });
    }
    stack.reduced.addEventListener("change", refresh, { signal });
    stack.wide.addEventListener("change", refresh, { signal });
    document.addEventListener("visibilitychange", refresh, { signal });
    window.addEventListener("touchstart", () => { reading = false; }, { passive: true, signal });
    window.addEventListener("wheel", event => {
      reading = event.target instanceof Element && event.target.closest("input,textarea,select,[contenteditable]") !== null;
      if (site.motion.enabled && stack.wide.matches && !stack.reduced.matches && !ruler.current?.inert) {
        assist.wheel(event, previousY);
      }
    }, { passive: true, signal });
    // Let the browser reveal focused controls at their real document positions.
    window.addEventListener("keydown", event => {
      assist.cancel();
      if (event.key === "Tab") {
        reading = true;
        stack.clear();
      } else if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "End", "Home"].includes(event.key) &&
          !(event.target instanceof Element && event.target.closest("input,textarea,select,[contenteditable]"))) {
        reading = false;
      }
      schedule();
    }, { signal });
    window.addEventListener("focusin", event => {
      if (event.target instanceof Element && event.target.matches("input,textarea,select,[contenteditable]")) {
        reading = true;
        stack.clear();
      }
      refresh();
    }, { signal });
    return () => {
      listeners.abort();
      assist.cancel();
      if (navElement) {
        release(navElement);
        navElement.style.bottom = "";
      }
      modal.disconnect();
      changes.disconnect();
      sizes.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(restoreFrame);
      window.removeEventListener("load", restoreFragment);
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

    if (nav.hasAttribute("data-tracking") || !from?.isConnected || from === link || !site.motion.enabled ||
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
