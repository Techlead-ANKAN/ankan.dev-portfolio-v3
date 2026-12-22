"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { contact, emailLink, type MessageState } from "../../content/contact";
import { publicLinks } from "../../content/selectors";
import styles from "./Contact.module.css";

const { form } = contact;
const email = emailLink(contact.email);

function Title({ text }: { text: string }) {
  return <>{text.replace(/\.$/, "")}{text.endsWith(".") && <span>.</span>}</>;
}

// Reserve the graphic's exact space, but keep it out of Home's network
// requests even when a browser prefetches distant lazy images.
function Cable() {
  const frame = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: "240px" });
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);
  const artwork = <Image src={contact.cable} width={1008} height={1042} alt="" unoptimized />;
  return (
    <div className={styles.cable} ref={frame}>
      {near && artwork}
      <noscript>{artwork}</noscript>
    </div>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
      <path d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}

function MessageFields({ state }: { state: MessageState }) {
  return (
    <form className={styles.form} aria-labelledby="message-heading" aria-describedby="message-status"
      method="dialog" data-state={state} onSubmit={event => event.preventDefault()}>
      <h3 id="message-heading"><Title text={form.title} /></h3>
      <p id="message-status">
        {form.unavailable} {email && <a href={email}>{form.alternative}</a>}
      </p>
      {form.fields.map(field => (
        <label key={field.id}>
          {field.label}{field.required && <span aria-hidden="true" title={form.required}> *</span>}
          {field.kind === "textarea"
            ? <textarea required={field.required} rows={4} />
            : <input type={field.kind} autoComplete={field.autoComplete} required={field.required} />}
        </label>
      ))}
      <button className={styles.action} type="submit" disabled>{form.action}<Arrow /></button>
    </form>
  );
}

export function Contact() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    // Some mobile keyboards shrink only the visual viewport.
    const viewport = window.visualViewport;
    const root = section.current!;
    function reveal() {
      const field = document.activeElement;
      if (!viewport || !root.contains(field) || !field?.matches("input, textarea")) return;
      const bounds = field.getBoundingClientRect();
      const ruler = document.querySelector("nav")!.getBoundingClientRect();
      const bottom = Math.min(viewport.offsetTop + viewport.height, ruler.top);
      if (bounds.bottom > bottom - 12) window.scrollBy(0, bounds.bottom - bottom + 12);
      else if (bounds.top < viewport.offsetTop + 12) window.scrollBy(0, bounds.top - viewport.offsetTop - 12);
    }
    viewport?.addEventListener("resize", reveal);
    root.addEventListener("focusin", reveal);
    return () => {
      viewport?.removeEventListener("resize", reveal);
      root.removeEventListener("focusin", reveal);
    };
  }, []);

  return (
    <section id="contact" ref={section} tabIndex={-1} className={styles.contact} aria-labelledby="contact-title"
      onKeyDown={event => {
        if (event.key === "Escape" && panel.current?.open) panel.current.open = false;
      }}>
      <div className={styles.layout}>
        <header className={styles.intro}>
          <p>{contact.eyebrow}</p>
          <h2 id="contact-title"><Title text={contact.title} /></h2>
          <p>{contact.intro}</p>
        </header>
        <Cable />
        <details ref={panel} onToggle={({ currentTarget }) => {
          section.current?.scrollIntoView({ block: "start" });
          currentTarget.querySelector<HTMLElement>(currentTarget.open ? "input,textarea" : "summary")?.focus({ preventScroll: true });
        }}>
          <summary>
            <span className={styles.action}>{form.open}<Arrow /></span>
            <span className={styles.back}><Arrow />{form.back}</span>
            <span className={styles.close} aria-label={form.close} role="img">
              <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.5">
                <path d="m3 3 18 18M3 21 21 3" />
              </svg>
            </span>
          </summary>
          <MessageFields state="idle" />
        </details>
        <p className={styles.notice} aria-hidden="true">{form.unavailable}</p>
        <ul className={styles.links}>
          <li>{email ? <a href={email}>{contact.emailLabel}<Arrow /></a> : <span>{contact.emailPending}</span>}</li>
          {publicLinks(contact.socials).map(({ label, url }) => (
            <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}<Arrow /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
