"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { contact, emailLink, type ContactField, type MessageState } from "../../content/contact";
import { publicLinks } from "../../content/selectors";
import { accessKey, submitMessage, type Result } from "./submitMessage";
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
  const artwork = <Image src={contact.cable} width={1008} height={1042} alt="" role="presentation" unoptimized />;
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

// Keep the static, pre-hydration form inert even in a configured build.
const subscribe = () => () => {};
type Errors = Partial<Record<ContactField["id"], string>>;

function MessageFields({ available, hint }: { available: boolean; hint: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Result | "pending" | null>(null);
  const request = useRef<AbortController | null>(null);
  const status = useRef<HTMLDivElement>(null);
  const pending = result === "pending";
  const state: MessageState = !result ? "idle" : pending ? "pending" : result === "success" ? "success" : "error";

  useEffect(() => () => {
    request.current?.abort();
    request.current = null;
  }, []);

  useEffect(() => {
    const node = status.current;
    // Don't pull someone back to Contact if they left while waiting.
    if (!result || pending || !node?.closest("details[open]")) return;
    const panel = node.closest("form")!.getBoundingClientRect();
    if (panel.top < window.innerHeight && panel.bottom > 0) {
      node.scrollIntoView({ block: "nearest" });
    }
  }, [result, pending]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!available || request.current) return;

    const element = event.currentTarget;
    const draft = { name: "", email: "", message: "" };
    const invalid: Errors = {};
    let first: HTMLElement | undefined;
    for (const field of form.fields) {
      const input = element.elements.namedItem(field.id) as HTMLInputElement | HTMLTextAreaElement;
      const value = input.value.trim();
      draft[field.id] = value;
      if (field.required && !value) invalid[field.id] = field.missing;
      else if (value.length > field.maxLength) invalid[field.id] = form.tooLong(field.maxLength);
      else if (input.validity.typeMismatch) invalid[field.id] = form.invalidEmail;
      if (invalid[field.id]) first ??= input;
    }
    setErrors(invalid);
    if (first) {
      setResult(null);
      first.focus();
      return;
    }
    if (new FormData(element).has("botcheck")) {
      setResult("rejected");
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    // Disabling a focused submit button otherwise drops focus onto the document.
    if (document.activeElement === element.querySelector("button")) {
      status.current?.focus({ preventScroll: true });
    }
    setResult("pending");
    const outcome = await submitMessage(draft, controller);
    if (request.current !== controller) return;
    request.current = null;
    if (outcome === "success") element.reset();
    setResult(outcome);
  }

  return (
    <form className={styles.form} aria-labelledby="message-heading" aria-describedby="message-status"
      method="dialog" noValidate data-state={state} onSubmit={send}>
      <h3 id="message-heading"><Title text={form.title} /></h3>
      <p id="message-status">
        {hint} {email && <a href={email}>{form.alternative}</a>}
      </p>
      {form.fields.map(field => {
        const error = errors[field.id];
        const props = {
          name: field.id,
          id: "message-" + field.id,
          required: field.required,
          maxLength: field.maxLength,
          readOnly: pending,
          "aria-invalid": !!error,
          "aria-describedby": error ? field.id + "-error" : undefined,
          onInput: () => {
            if (error) setErrors(current => ({ ...current, [field.id]: undefined }));
            if (!pending) setResult(null);
          },
        };
        return (
          <div key={field.id}>
            <label htmlFor={props.id}>
              {field.label}{field.required && <span aria-hidden="true" title={form.required}> *</span>}
            </label>
            {field.kind === "textarea"
              ? <textarea {...props} rows={4} />
              : <input {...props} type={field.kind} autoComplete={field.autoComplete} />}
            {error && <span className={styles.error} id={field.id + "-error"} role="alert">{error}</span>}
          </div>
        );
      })}
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      {available && <div className={styles.privacy} id="message-privacy">{form.privacy}</div>}
      <div ref={status} tabIndex={-1} role="status" aria-atomic="true" className={styles.feedback}>
        {result && form.feedback[result]}
      </div>
      <button className={styles.action} type="submit" disabled={!available || pending}
        aria-busy={pending} aria-describedby={available ? "message-privacy" : "message-status"}>
        {pending ? form.feedback.pending : form.action}<Arrow />
      </button>
    </form>
  );
}

export function Contact() {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const available = hydrated && !!accessKey;
  const hint = !hydrated ? form.noScript : available ? form.hint : form.unavailable;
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
          <MessageFields available={available} hint={hint} />
        </details>
        <p className={styles.notice} aria-hidden="true">{hint}</p>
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
