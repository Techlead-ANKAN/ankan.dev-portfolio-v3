"use client";

import { createContext, useEffect, useRef, useState, type ReactNode } from "react";

export const PlaybackVisibility = createContext(false);

// All players in an overview share one visibility boundary. A study observes its figure.
export function PlaybackScope({ as: Tag, children, ...props }: {
  as: "section" | "figure";
  id?: string;
  className: string;
  "aria-labelledby"?: string;
  children: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const [sectionVisible, setVisible] = useState(false);

  useEffect(() => {
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio > 0;
      update();
    }, { threshold: [0, 0.001] });
    observer.observe(section.current!);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <Tag ref={section} tabIndex={Tag === "section" ? -1 : undefined} {...props}>
      <PlaybackVisibility.Provider value={sectionVisible}>{children}</PlaybackVisibility.Provider>
    </Tag>
  );
}
