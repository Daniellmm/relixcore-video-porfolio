import { notFound } from "next/navigation";
import SmoothScrollProvider from "../../components/SmoothScrollProvider";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProjectDetailContent from "../../components/ProjectDetailContent";
import { projects } from "../../../lib/data";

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
      <Navbar />
      
      {/* 
        We separate out the Client Component that handles the GSAP scroll 
        animations to keep this page component as a Server Component.
      */}
      <ProjectDetailContent project={project} />

      <Footer />
    </SmoothScrollProvider>
  );
}
