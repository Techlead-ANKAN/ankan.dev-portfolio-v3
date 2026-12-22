"use client";

import { useSyncExternalStore } from "react";

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener("pageshow", update);
  window.addEventListener("projectchange", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("pageshow", update);
    window.removeEventListener("projectchange", update);
  };
}

// The static export supplies a stable default before the browser query is available.
export function usePageSearch() {
  return useSyncExternalStore(subscribe, () => location.search, () => "");
}

export function chooseProject(slug: string) {
  const url = new URL(location.href);
  url.searchParams.set("project", slug);
  url.hash = "projects";
  if (url.href === location.href) return;
  history.pushState(null, "", url);
  window.dispatchEvent(new Event("projectchange"));
}

// Carry unrelated parameters through native document navigation. The detail
// path, rather than an incoming query, identifies the project to restore.
export function projectReturnHref(slug: string, search: string) {
  const params = new URLSearchParams(search);
  params.set("project", slug);
  return `/?${params}#projects`;
}

export function projectDetailHref(path: string, search: string) {
  const params = new URLSearchParams(search);
  params.delete("project");
  return params.size ? `${path}?${params}` : path;
}
