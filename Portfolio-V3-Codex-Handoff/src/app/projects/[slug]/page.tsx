import { notFound } from "next/navigation";
import { Container } from "../../../components/Container";
import { ProjectStudy } from "../../../components/ProjectStudy";
import { projects } from "../../../content/projects";
import { hasPublicStudy, staticStudyParams } from "../../../content/selectors";
import { pageMetadata, structuredData } from "../../../content/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return staticStudyParams(projects);
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project || !hasPublicStudy(project)) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata(project);
}

export default async function Page({ params }: Props) {
  const project = await getProject(params);
  return (
    <Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(project) }} />
      <ProjectStudy project={project} />
    </Container>
  );
}
