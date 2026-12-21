import RevealText from "@/components/ui/reveal-text";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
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

// Adapted from tedawf.com ProjectCard (MIT). See LICENSE.tedawf.
function ProjectCard({ project }: { project: ProjectSummary }) {
  const { title: name, summary: description, cover, technologies } = project;
  const href = `/projects/${project.slug}`;
  const image = mediaFile(cover);
  const tags = technologies?.map((tag) => tag.name);

  return (
    <Card className="project-card relative flex flex-col hover:shadow-md focus-within:shadow-md">
      <CardHeader className={image ? "pb-0" : undefined}>
        {image && (
          <ImageWithSkeleton
            key={image.src}
            src={image.src}
            alt={image.alt || name}
            width={500}
            height={300}
            sizes="(max-width: 640px) calc(100vw - 4rem), 344px"
            quality={75}
            containerClassName="h-40 w-full shadow-[0_-2px_4px_1px_rgb(0_0_0/0.12)]"
            className="h-40 w-full object-cover object-top"
          />
        )}
      </CardHeader>
      <CardContent
        className={`flex flex-col gap-2 ${image ? "relative -mt-1 bg-card pt-4 before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px before:shadow-[0_-2px_4px_1px_rgb(0_0_0/0.12)]" : ""}`}
      >
        <CardTitle>{name}</CardTitle>
        <p className="max-w-full text-pretty text-xs text-muted-foreground">
          {description}
        </p>
      </CardContent>
      <CardFooter className="flex h-full flex-col items-start justify-between gap-4">
        {tags && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {tags.toSorted().map((tag) => (
              <Badge
                key={tag}
                className="px-1 py-0 text-[10px]"
                variant="secondary"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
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
        className="site-link inline-flex w-fit items-center gap-1.5 text-sm whitespace-nowrap"
      >
        All projects <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    );
  }
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="flex flex-col gap-4 sm:gap-5"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2
          id="projects-heading"
          className="text-[clamp(1.375rem,3vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.04em] text-foreground"
        >
          <RevealText text="Featured Projects" onScroll />
        </h2>
        <Link
          href="/projects"
          className="site-link inline-flex items-center gap-1.5 text-sm whitespace-nowrap"
        >
          All projects <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ProjectGrid projects={featured} />
    </section>
  );
}
