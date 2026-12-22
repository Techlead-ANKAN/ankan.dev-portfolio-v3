import type { Link } from "../content/types";
import { publicLinks } from "../content/selectors";

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 17 17 3M3 3h14v14" />
    </svg>
  );
}

export function ProjectLinks({ links, className }: { links?: Link[]; className: string }) {
  const destinations = publicLinks(links);
  if (!destinations.length) return null;
  return (
    <div className={className}>
      {destinations.map(link => <a key={link.label} href={link.url}>{link.label}<Arrow /></a>)}
    </div>
  );
}
