import { notFound } from "next/navigation";
import SmoothScrollProvider from "../../components/SmoothScrollProvider";
import ProjectDetailContent from "../../components/ProjectDetailContent";
import { projects } from "../../projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default async function ProjectPage({ params }) {
  const resolvedParams = await params;
  const { id } = resolvedParams;
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) {
    notFound();
  }

  return (
    <SmoothScrollProvider>
    
      <ProjectDetailContent project={project} />

    </SmoothScrollProvider>
  );
} 
