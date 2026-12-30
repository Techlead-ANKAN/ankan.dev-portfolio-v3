import { site } from "../content/site";
import styles from "./AnkanSplash.module.css";

// Inter 700 advances keep the stroke and masks fixed through a cold font swap.
const advances: Record<string, string> = {
  a: "0.580566em",
  n: "0.622559em",
  k: "0.580078em",
};

// Run at parse time so neither the first frame nor dismissal waits for hydration.
// Only this decorative element changes before React attaches. Fail open if
// storage is blocked, including browsers that allow reads but reject writes.
const startSplash = `(() => {
  if (location.pathname.startsWith("/blog/")) return;
  const layer = document.currentScript.parentElement;
  const key = "ankan-splash-v1-played";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch { return; }
  if (reduced.matches) return;

  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true, capture: true };
  function finish() {
    layer.hidden = true;
    listeners.abort();
    clearTimeout(timer);
  }
  // Keep a fallback even if no animation starts. The first frame callback
  // can precede CSS playback, so anchor the deadline to the animation clock.
  let timer = setTimeout(finish, 1700);
  layer.addEventListener("animationstart", event => {
    if (event.target !== layer || event.pseudoElement) return;
    const start = layer.getAnimations().find(a => a.animationName === event.animationName)?.startTime;
    if (typeof start !== "number") return;
    clearTimeout(timer);
    timer = setTimeout(finish, Math.max(0, start + 1700 - performance.now()));
  }, options);
  for (const type of ["keydown", "pointerdown", "wheel", "pagehide", "hashchange", "popstate"]) {
    addEventListener(type, finish, options);
  }
  reduced.addEventListener("change", finish, options);
  layer.addEventListener("animationend", event => {
    if (event.target === layer && !event.pseudoElement) finish();
  }, options);
  layer.hidden = false;
})();`;

export function AnkanSplash() {
  if (!site.motion.enabled) return null;

  return (
    <div id="splash" className={styles.layer} aria-hidden="true" hidden suppressHydrationWarning>
      <div className={styles.mark}>
        <span className={styles.slash} />
        {Array.from(site.splashWord, (letter, i) => (
          <span key={i} className={styles.mask} style={{ width: advances[letter] }}>
            <span style={{ animationDelay: `${320 + i * 64}ms` }}>{letter}</span>
          </span>
        ))}
        <span className={styles.dot} />
      </div>
      <script id="splash-session" dangerouslySetInnerHTML={{ __html: startSplash }} />
    </div>
  );
}
