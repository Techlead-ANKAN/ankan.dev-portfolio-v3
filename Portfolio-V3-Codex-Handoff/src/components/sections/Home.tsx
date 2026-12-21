import { home } from "../../content/home";
import { site } from "../../content/site";
import { SoftwareStack } from "../SoftwareStack";
import styles from "./Home.module.css";

export function Home() {
  const { eyebrow, nameLines, intro, action } = home;

  return (
    <section id="home" aria-labelledby="home-name" className={styles.home}>
      <div className={styles.composition}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 id="home-name" className={styles.name}>
            {nameLines.map((line, index) => {
              const accent = index === nameLines.length - 1 && line.endsWith(".");
              return (
                <span key={line}>
                  {accent ? line.slice(0, -1) : line}
                  {accent && <span className={styles.period}>.</span>}
                </span>
              );
            })}
          </h1>
          <p className={styles.intro}>{intro}</p>
          <a
            className={styles.action}
            href={action.href}
            title={site.labels.unavailable}
            aria-description={site.labels.unavailable}
          >
            {action.label}
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2 18 18 2M5 2h13v13" />
            </svg>
          </a>
        </div>
        <SoftwareStack />
      </div>
    </section>
  );
}
