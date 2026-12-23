import { notFound } from "next/navigation";
import { Container } from "../../../components/Container";
import { ProjectStudy } from "../../../components/ProjectStudy";
import { projects } from "../../../content/projects";
import { hasPublicStudy, staticStudyParams } from "../../../content/selectors";
import { site } from "../../../content/site";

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
  return { title: `${project.title} | ${site.title}`, description: project.study.intro };
}

export default async function Page({ params }: Props) {
  return <Container><ProjectStudy project={await getProject(params)} /></Container>;
}
