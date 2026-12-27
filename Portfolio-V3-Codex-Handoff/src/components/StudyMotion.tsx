"use client";

import { useState } from "react";
import { requiresManager } from "../content/selectors";
import type { ClaimFlow, Media } from "../content/types";
import { PreviewPlayer } from "./PreviewPlayer";
import styles from "./CaseStudy.module.css";

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});

// Follow the two examples and the return path in the same 21s film.
// Pausing, seeking or looping the video also controls the narrow diagram.
function VerticalFlow({ flow, time }: { flow: ClaimFlow; time: number }) {
  const amount = time < 5.5 ? flow.limit : flow.example;
  const small = !requiresManager(flow, amount);
  const current = small ? (time < 3.6 ? 0 : 1)
    : time < 8.4 ? 0 : time < 11.6 ? 1 : time < 15.1 ? 2
    : time < 16.9 ? 0 : time < 19.1 ? 1 : 3;
  const steps = small
    ? [flow.review, flow.approve, flow.resolved]
    : [flow.review, flow.manager, flow.correct, flow.resolved];
  const marker = Math.max(0, Math.min(1, (time - 10.5) / 2.3, 1 - (time - 13.8) / 1.4));
  return (
    <span className={styles.flow} aria-hidden="true">
      <span className={styles.example}>{flow.label}</span>
      <span className={styles.amount}>{rupees.format(amount)}</span>
      <span className={styles.steps}>
        {steps.map((label, index) => (
          <span key={label} data-current={index === current}
            data-lit={index <= current || (!small && time >= 15.1 && index < 3)}>
            {label}
          </span>
        ))}
        {!small && (
          <svg preserveAspectRatio="none" viewBox="0 0 108 126" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M49 118H101V8H2m6-6L2 8l6 6" />
            {marker > 0 && <circle cx="101" cy={8 + 110 * marker} r="7" fill="currentColor" stroke="white" />}
          </svg>
        )}
      </span>
    </span>
  );
}

export function StudyMotion({ media, title, flow }: { media: Media; title: string; flow?: ClaimFlow }) {
  const [time, setTime] = useState(14.45);
  return (
    <>
      <PreviewPlayer priority id="study-motion" title={title} media={media} onTime={flow ? setTime : undefined} />
      {flow && <VerticalFlow flow={flow} time={time} />}
    </>
  );
}
