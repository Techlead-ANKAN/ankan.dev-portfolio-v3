import { site } from "../content/site";

const standard = new Set(["home", "about", "experience", "projects", "skills", "contact"]);

export function developerStack(main: HTMLElement) {
  const wide = matchMedia("(min-width: 64rem) and (min-height: 32rem)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let pair: HTMLElement[] = [];

  function clear() {
    if (!pair.length) return;
    main.removeAttribute("data-stack");
    for (const sheet of pair) {
      delete sheet.dataset.sheet;
      delete sheet.dataset.station;
      for (const name of ["lift", "pivot", "depth", "shade", "pitch", "guide", "paper-width", "sheet-height"]) {
        sheet.style.removeProperty("--" + name);
      }
    }
    pair = [];
  }

  function paint(back: HTMLElement, front: HTMLElement, progress: number, travel: number,
    overhang: number, rail: number, width: number, frontHeight: number) {
    if (!wide.matches || reduced.matches || !site.motion.enabled ||
        !standard.has(back.id) || !standard.has(front.id)) {
      clear();
      return;
    }
    if (pair[0] !== back || pair[1] !== front) {
      clear();
      pair = [back, front];
      main.dataset.stack = "";
      back.dataset.sheet = "back";
      front.dataset.sheet = "front";
      const index = site.navigation.findIndex(item => item.id === front.id);
      front.dataset.station = String(index + 1).padStart(2, "0") + "  " +
        site.navigation[index].label.replace(/^\//, "");
    }

    // Symmetric envelope means reversing at any scroll offset retraces the frame.
    const height = window.innerHeight;
    const depth = Math.sin(Math.PI * progress);
    const guide = Math.min(1, progress * 5, (1 - progress) * 5);
    // Enter from behind the ruler without flashing the full edge on a 1px scroll.
    const reveal = Math.max(0, 1 - progress * 8);
    back.style.setProperty("--paper-width", width + "px");
    back.style.setProperty("--pivot", overhang + "px");
    back.style.setProperty("--lift", travel + depth * height * 0.052 + "px");
    back.style.setProperty("--depth", String(1 - depth * 0.09));
    back.style.setProperty("--shade", String(1 - depth * 0.27));
    front.style.setProperty("--paper-width", width + "px");
    front.style.setProperty("--lift", (Math.min(54, rail * 0.48) * reveal - rail * (1 - progress)) + "px");
    front.style.setProperty("--depth", String(1 - depth * 0.05));
    front.style.setProperty("--sheet-height", frontHeight + "px");
    front.style.setProperty("--pitch", depth * 3.1 + "deg");
    front.style.setProperty("--guide", String(guide));
  }
  return { clear, paint, reduced, wide };
}
