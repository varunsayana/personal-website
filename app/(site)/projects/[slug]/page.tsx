import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import ProjectResources from "@/components/project-resources";
import { Badge } from "@/components/ui/Badge";
import { getProject, mediaFile } from "@/lib/portfolio";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} · Varun Sayana`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject((await params).slug);
  if (!project) notFound();
  const cover = mediaFile(project.cover);

  return (
    <main className="mx-auto w-full max-w-[42rem] px-5 py-12 sm:px-6">
      <Link
        href="/projects"
        className="site-link inline-flex items-center gap-1.5 text-sm"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All projects
      </Link>
      <article className="mt-6">
        {cover && (
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width || 1000}
            height={cover.height || 600}
            sizes="(max-width: 672px) 100vw, 624px"
            className="mb-8 h-auto w-full rounded-lg"
          />
        )}
        <h1 className="text-3xl sm:text-4xl">{project.title}</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <ProjectResources resources={project.resources} />
        {!!project.technologies?.length && (
          <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tag) => (
              <li key={tag.id || tag.name}>
                <Badge variant="secondary">{tag.name}</Badge>
              </li>
            ))}
          </ul>
        )}
        {project.body && (
          <RichText
            data={project.body}
            className="mt-8 space-y-4 leading-relaxed [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_h2]:text-2xl [&_h3]:text-xl [&_img]:h-auto [&_img]:max-w-full [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
          />
        )}
      </article>
    </main>
  );
}
