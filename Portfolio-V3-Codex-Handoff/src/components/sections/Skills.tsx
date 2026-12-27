"use client";

import { startTransition, useContext, useEffect, useRef, useState } from "react";
import { skills, type SkillGroup } from "../../content/skills";
import { PlaybackScope, PlaybackVisibility } from "../PlaybackScope";
import { frameAt, progress } from "./skillTimeline";
import styles from "./Skills.module.css";

const { flow, controls } = skills;
const media = "(prefers-reduced-motion: reduce)";
function useWorkflow() {
  const [mode, setMode] = useState<"server" | "auto" | "static">("server");
  const visible = useContext(PlaybackVisibility);
  const [choice, choose] = useState<"play" | "pause" | null>(null);
  const [seconds, setSeconds] = useState(0);
  const elapsed = useRef(0);
  const still = mode !== "auto" && !choice;
  const playing = choice === "play" || (choice === null && mode === "auto");
  const running = visible && playing;
  // Only explicit playback in reduced-motion mode should override the OS.
  useEffect(() => {
    const query = matchMedia(media);
    function changed() {
      setMode(query.matches ? "static" : "auto");
      if (query.matches) choose(previous => previous === "pause" ? previous : null);
    }
    changed();
    query.addEventListener("change", changed);
    return () => query.removeEventListener("change", changed);
  }, []);

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let id: number;
    function tick(now: number) {
      if (now - last >= 1000 / 30) {
        elapsed.current = (elapsed.current + (now - last) / 1000) % flow.duration;
        last = now;
        const position = elapsed.current;
        startTransition(() => setSeconds(position));
      }
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running]);

  return {
    ready: mode !== "server",
    staticText: mode !== "auto",
    frame: frameAt(still ? flow.duration : seconds),
    playing,
    toggle: () => choose(playing ? "pause" : "play"),
    replay: () => {
      elapsed.current = 0;
      setSeconds(0);
      choose("play");
    },
  };
}

type Frame = ReturnType<typeof frameAt>;

function Signal({ x, y }: { x: number; y: number }) {
  return <span className={styles.signal} style={{ left: x + "%", top: y + "%" }} />;
}

function Technology({ name, index, count, backend, frame }: {
  name: string; index: number; count: number; backend: boolean; frame: Frame;
}) {
  const signal = skills.signals[name];
  const t = progress(frame.time, signal?.pulses ?? []);
  const active = backend && !!signal && signal.pulses.some(([start]) =>
    start <= frame.time && (frame.time < 9.45 || start >= 9.45));
  // Coordinates relative to this row. Every curve ends at the panel midpoint.
  const end = (count / 2 - index) * 100;
  return (
    <li data-active={active}>
      <span>{name}</span>
      <span className={styles.role}>{signal?.role}</span>
      <span aria-hidden="true" className={styles.connector}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={`M0 50 C45 50 56 ${end} 100 ${end}`} stroke="currentColor" fill="none" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* Evaluate the same cubic as the SVG, keeping the dot round at every aspect ratio. */}
        {t !== undefined && <Signal x={135 * t * (1-t)**2 + 168 * t**2 * (1-t) + 100 * t**3}
          y={50 + (end - 50) * t**2 * (3 - 2*t)} />}
      </span>
      {t !== undefined && <span aria-hidden="true" className={styles.mobileSignal}>
        <Signal x={50} y={50 + t * (count - index - 0.7) * 100} />
      </span>}
    </li>
  );
}

function Backend({ title, frame }: { title: string; frame: Frame }) {
  const bridge = progress(frame.time, flow.bridge);
  const position = (frame.stage + (frame.travel ?? 0)) * 100 / (flow.stages.length - 1);
  return (
    <div className={styles.backend} aria-hidden="true">
      <div className={styles.request}>
        <span className={styles.title}>{title}</span>
        <span>{flow.request}</span>
        <span>{frame.displayName}</span>
      </div>
      <div className={styles.rail}>
        <div style={{ width: Math.max(0, position) + "%" }} />
        {flow.stages.map((label, i) => <span key={label} data-active={i <= frame.stage}
          data-current={frame.stage === i}>{label}</span>)}
        {frame.travel !== undefined && <Signal x={position} y={0} />}
      </div>
      <p>{frame.status}</p>
      <div className={styles.bridge}>{bridge !== undefined && <Signal x={50} y={100 * (1 - bridge)} />}</div>
    </div>
  );
}

function Frontend({ title, frame }: { title: string; frame: Frame }) {
  return (
    <div className={styles.frontend} aria-hidden="true">
      <div>
        <span className={styles.title}>{title}</span>
        <p>{frame.message}</p>
      </div>
      <div className={styles.form}>
        <span>{frame.invalid && <em className={styles.error}>{frame.message}</em>}<bdi>{flow.field}</bdi></span>
        <span data-invalid={frame.invalid}>{frame.displayName}</span>
        <strong data-pending={frame.sending}>{frame.action}</strong>
      </div>
    </div>
  );
}

function Group({ group: { title, items, panel }, frame }: { group: SkillGroup; frame: Frame }) {
  return (
    <div className={styles.group} data-panel={panel}>
      <h3>{title}</h3>
      <ul>
        {items.map((name, index) => <Technology key={name} name={name} index={index}
          count={items.length} backend={panel === "backend"} frame={frame} />)}
      </ul>
      {panel === "backend" && <Backend title={title} frame={frame} />}
      {panel === "frontend" && <Frontend title={title} frame={frame} />}
    </div>
  );
}

function Workflow() {
  const { ready, staticText, frame, playing, toggle, replay } = useWorkflow();
  const label = playing ? controls.pause : controls.play;
  return (
    <div className={styles.composition}>
      <h2 id="skills-title">{skills.heading}<span aria-hidden="true">.</span></h2>
      <p>{skills.subtitle}</p>
      <div className={styles.legend}>
        <div aria-hidden="true">{skills.columns.map(label => <span key={label}>{label}</span>)}</div>
        {ready && <div className={styles.controls}>
          <button type="button" onClick={toggle} aria-label={label} title={label}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M5 4h5v16H5zm9 0h5v16h-5z" : "M6 3v18l14-9z"} />
            </svg>
          </button>
          <button type="button" onClick={replay} aria-label={controls.replay} title={controls.replay}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 4v6h6M3 10a9 9 0 1 1 1 7" />
            </svg>
          </button>
        </div>}
      </div>
      {skills.groups.map(group => <Group key={group.title} group={group} frame={frame} />)}
      <p className={staticText ? styles.summary : styles.srOnly}>{flow.description}</p>
    </div>
  );
}

export function Skills() {
  return (
    <PlaybackScope as="section" className={styles.skills} id="skills" aria-labelledby="skills-title">
      <Workflow />
    </PlaybackScope>
  );
}
