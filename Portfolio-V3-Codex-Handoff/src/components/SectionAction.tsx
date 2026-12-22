"use client";

import type { ReactNode } from "react";
import { usePageSearch } from "./usePageSearch";

export function SectionAction({ href, className, children }: {
  href: string; className: string; children: ReactNode;
}) {
  const search = usePageSearch();
  return (
    <a href={href.startsWith("/#") ? "/" + search + href.slice(1) : href} className={className}>
      {children}
    </a>
  );
}
