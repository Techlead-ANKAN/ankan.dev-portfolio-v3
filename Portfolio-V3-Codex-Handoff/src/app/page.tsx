import "./stack.css";
import { pageMetadata, structuredData } from "../content/seo";
import { Container } from "../components/Container";
import { sections } from "../components/sections";

export const metadata = pageMetadata();

export default function Page() {
  return (
    <Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData() }} />
      {sections.map(({ id, Component }) => <Component key={id} />)}
    </Container>
  );
}
