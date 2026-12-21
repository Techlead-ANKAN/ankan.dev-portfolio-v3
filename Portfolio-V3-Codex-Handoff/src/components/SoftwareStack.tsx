import Image from "next/image";
import { home } from "../content/home";
import styles from "./SoftwareStack.module.css";

// Leader end points measured in the artwork's 800 × 820 coordinate system.
const labelY = [93, 230, 367, 503];

export function SoftwareStack() {
  const { artwork, layers } = home;

  return (
    <figure className={styles.stack}>
      <Image
        src={artwork.src}
        alt={artwork.alt}
        width={800}
        height={820}
        loading="eager"
        unoptimized
      />
      <figcaption>
        <svg className={styles.leaders} viewBox="0 0 800 820" aria-hidden="true">
          {labelY.map(y => (
            <g key={y} transform={`translate(712 ${y})`}>
              <path d="M0 39 71 0H169" />
              <circle cy="39" r="6" />
            </g>
          ))}
        </svg>
        <ol className={styles.labels}>
          {layers.map((label, index) => (
            <li key={label} style={{ top: `${(labelY[index] / 820) * 100}%` }}>
              {label}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
