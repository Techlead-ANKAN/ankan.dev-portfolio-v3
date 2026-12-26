import { notFound } from "next/navigation";
import { CaseStudy } from "../../../components/CaseStudy";
import { Container } from "../../../components/Container";
import { experiences } from "../../../content/experience";
import { hasPublicStudy, staticStudyParams } from "../../../content/selectors";
import { pageMetadata, structuredData } from "../../../content/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return staticStudyParams(experiences);
}

async function getEntry(params: Props["params"]) {
  const { slug } = await params;
  const entry = experiences.find(item => item.slug === slug);
  if (!entry || !hasPublicStudy(entry)) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const entry = await getEntry(params);
  return pageMetadata(entry);
}

export default async function Page({ params }: Props) {
  const entry = await getEntry(params);
  return (
    <Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(entry) }} />
      <CaseStudy entry={entry} />
    </Container>
  );
}
