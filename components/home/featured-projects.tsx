import { ArrowUpRight, ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

import { mediaFile, type ProjectSummary } from "@/lib/portfolio";

function ProjectCard({ project }: { project: ProjectSummary }) {
  const name = project.title;
  const description = project.summary;
  const href = `/projects/${project.slug}`;
  const tags = project.technologies?.map((tag) => tag.name) ?? [];
  const image = mediaFile(project.cover);
  return (
    <Card className="relative flex flex-col">
      <CardHeader>
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={500}
            height={300}
            sizes="(max-width: 640px) calc(100vw - 4rem), 344px"
            className="h-40 w-full object-cover object-top"
          />
        ) : (
          <div className="grid h-40 w-full place-items-center bg-muted">
            <ImageIcon
              aria-hidden="true"
              className="size-6 text-muted-foreground"
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <CardTitle>{name}</CardTitle>
        <p className="max-w-full text-pretty text-xs text-muted-foreground">
          {description}
        </p>
      </CardContent>
      <CardFooter className="flex h-full flex-col items-start justify-between gap-4">
        <div className="mt-2 flex flex-wrap gap-1">
          {[...tags].sort().map((tag) => (
            <Badge
              key={tag}
              className="px-1 py-0 text-[10px]"
              variant="secondary"
            >
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex flex-row flex-wrap items-start gap-1">
          <Badge className="flex gap-2 px-2 py-1 text-[10px]">
            <Link
              href={href}
              aria-label={`Read more about ${name}`}
              className="inline-flex items-center gap-2 after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              <ArrowUpRight aria-hidden="true" className="size-3" />
              Read more
            </Link>
          </Badge>
        </div>
      </CardFooter>
    </Card>
  );
}

export function ProjectGrid({ projects }: { projects: ProjectSummary[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default function FeaturedProjects({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  if (!projects.length) return null;
  const featured = projects.filter((project) => project.featured);
  if (!featured.length) {
    return (
      <Link
        href="/projects"
        className="inline-block text-sm text-muted-foreground hover:text-foreground"
      >
        All projects →
      </Link>
    );
  }
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="flex flex-col gap-8"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2
          id="projects-heading"
          className="text-[clamp(1.375rem,3vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.04em] text-foreground"
        >
          Featured Projects
        </h2>
        <Link
          href="/projects"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          All projects
        </Link>
      </div>
      <ProjectGrid projects={featured} />
    </section>
  );
}
