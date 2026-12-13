import Link from "next/link";
import { ProjectGrid } from "@/components/home/featured-projects";
import { getProjects } from "@/lib/portfolio";

export const metadata = { title: "Projects · Varun Sayana" };

export default async function Projects() {
  const projects = await getProjects();
  return (
    <main className="mx-auto flex w-full max-w-[42rem] flex-col gap-8 px-5 py-12 sm:px-6">
      <Link
        href="/"
        className="self-start text-sm text-muted-foreground hover:text-foreground"
      >
        ← Home
      </Link>
      <h1 className="text-3xl">Projects</h1>
      {projects.length ? (
        <ProjectGrid projects={projects} />
      ) : (
        <p>No published projects yet.</p>
      )}
    </main>
  );
}
