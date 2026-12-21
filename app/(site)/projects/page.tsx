import RevealText from "@/components/ui/reveal-text";
import { ProjectGrid } from "@/components/home/featured-projects";
import { getProjects } from "@/lib/portfolio";

export const metadata = { title: "Projects · Varun Sayana" };

export default async function Projects() {
  const projects = await getProjects();
  return (
    <main className="mx-auto flex w-full max-w-[42rem] flex-col gap-8 px-5 pt-6 pb-10 sm:gap-10 sm:px-6 sm:pt-9 sm:pb-12">
      <h1 className="text-3xl"><RevealText text="Projects" /></h1>
      {projects.length ? (
        <ProjectGrid projects={projects} />
      ) : (
        <p>No published projects yet.</p>
      )}
    </main>
  );
}
