import { Container } from "../components/Container";
import { sections } from "../components/sections";

export default function Page() {
  return (
    <Container>
      {sections.map(({ id, Component }) => <Component key={id} />)}
    </Container>
  );
}
