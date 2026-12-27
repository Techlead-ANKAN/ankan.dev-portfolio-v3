"use client";

import { preload } from "react-dom";
import { PlaybackVisibility } from "./PlaybackScope";
import { useContext, useEffect, useRef, useState } from "react";
import { site } from "../content/site";
import type { Media } from "../content/types";
import styles from "./PreviewPlayer.module.css";

type Props = {
  id: string;
  title: string;
  media: Media;
  replay?: boolean;
  priority?: boolean;
  onTime?: (seconds: number) => void;
};

export function PreviewPlayer({ id, title, media, onTime, replay, priority }: Props) {
  const visible = useContext(PlaybackVisibility);
  const video = useRef<HTMLVideoElement>(null);
  const [intent, setIntent] = useState<"auto" | "play" | "pause">("auto");
  const [reduced, setReduced] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const poster = media.poster ?? media.src.replace(/\.mp4$/i, ".webp");

  // Detail films are the initial visual. Keep offscreen overview posters lazy.
  if (priority) preload(poster, { as: "image", fetchPriority: "high" });

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => {
      setReduced(preference.matches || !site.motion.enabled);
      if (preference.matches) setIntent(previous => previous === "pause" ? previous : "auto");
    };
    motion();
    preference.addEventListener("change", motion);
    return () => preference.removeEventListener("change", motion);
  }, []);

  useEffect(() => {
    const node = video.current!;
    if (!visible || failed) return;
    if (!node.poster) node.poster = poster;
    if (blocked || intent === "pause" || (intent === "auto" && reduced)) return;

    let cancelled = false;
    if (!node.src) node.src = media.src;
    node.muted = true;
    function play() {
      node.play().catch(() => {
        if (!cancelled) setBlocked(true);
      });
    }

    // Some media engines seek back to zero at the native loop boundary,
    // but leave playback paused. Recover only within this eligible session.
    function resumeLoop() {
      if (!cancelled && !document.hidden && node.loop &&
          node.paused && node.currentTime < 0.25) {
        play();
      }
    }
    node.addEventListener("seeked", resumeLoop);
    play();
    return () => {
      cancelled = true;
      node.removeEventListener("seeked", resumeLoop);
      node.pause();
    };
  }, [visible, failed, blocked, intent, reduced, media.src, poster]);

  return (
    <>
      <button
        id={id}
        type="button"
        className={styles.player}
        data-prompt={reduced || blocked || intent === "pause"}
        disabled={failed}
        aria-label={`${failed ? site.labels.fallback : playing ? site.labels.pause : site.labels.play} — ${title}`}
        aria-description={media.description}
        onClick={() => {
          setBlocked(false);
          setIntent(playing ? "pause" : "play");
        }}
      >
        <video
          ref={video}
          muted
          playsInline
          loop={site.motion.videoLoop}
          poster={priority ? poster : undefined}
          preload="none"
          aria-hidden="true"
          onTimeUpdate={onTime && (event => onTime(event.currentTarget.currentTime))}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
        {failed ? (
          <span role="status" className={styles.failure}>{site.labels.fallback} — {media.description}</span>
        ) : (
          <span aria-hidden="true" className={styles.control}>
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path d={playing ? "M4 3h4v14H4zM12 3h4v14h-4z" : "M5 2l12 8-12 8z"} />
            </svg>
          </span>
        )}
      </button>
      {replay && !failed && (
        <button
          type="button"
          className={styles.replay}
          aria-label={`${site.labels.replay} — ${title}`}
          onClick={() => {
            if (video.current) video.current.currentTime = 0;
            setBlocked(false);
            setIntent("play");
          }}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M4 10a8 8 0 1 1 0 5M4 4v6h6" />
          </svg>
        </button>
      )}
      <noscript>
        <video className={styles.still} poster={poster} aria-label={media.description} preload="none" />
      </noscript>
    </>
  );
}
