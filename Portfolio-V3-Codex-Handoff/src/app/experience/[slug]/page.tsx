import { notFound } from "next/navigation";
import { CaseStudy } from "../../../components/CaseStudy";
import { Container } from "../../../components/Container";
import { experiences } from "../../../content/experience";
import { hasPublicStudy, staticStudyParams } from "../../../content/selectors";
import { site } from "../../../content/site";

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
  return {
    title: `${entry.study.heading ?? entry.study.title} · ${entry.study.companyName ?? entry.title} | ${site.title}`,
    description: `${entry.summary} ${entry.study.intro}`,
  };
}

export default async function Page({ params }: Props) {
  return <Container><CaseStudy entry={await getEntry(params)} /></Container>;
}
