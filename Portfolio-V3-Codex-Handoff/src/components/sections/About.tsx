import Image from "next/image";
import { about } from "../../content/about";
import styles from "./About.module.css";

export function About() {
  const { photo, location, eyebrow, heading, paragraphs, education } = about;
  const hasPeriod = heading.endsWith(".");

  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.composition}>
        <figure className={styles.frame}>
          {photo.available ? (
            <Image src={photo.src} alt={photo.alt} fill unoptimized className={styles.photo} />
          ) : (
            <span className={styles.placeholder} role="img" aria-label={`${photo.placeholder} — ${photo.alt}`}>
              {photo.placeholder}
            </span>
          )}
          <figcaption className={styles.location}>{location}</figcaption>
        </figure>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id="about-title" className={styles.heading}>
            {hasPeriod ? heading.slice(0, -1) : heading}
            {hasPeriod && <span>.</span>}
          </h2>
          <div className={styles.story}>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <dl className={styles.education}>
            {education.map(({ award, school }) => (
              <div key={award}>
                <dt>{award}</dt>
                <dd>{school}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
