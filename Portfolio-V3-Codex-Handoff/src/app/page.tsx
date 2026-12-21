import { Container } from "../components/Container";
import { site } from "../content/site";
import styles from "./page.module.css";

export default function Foundation() {
  return (
    <Container>
      <h1 className={styles.sample}>{site.title}</h1>
    </Container>
  );
}
