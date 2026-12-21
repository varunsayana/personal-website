import { ArrowUpRight, Box, Download, FileText, Github, ImageIcon, Link2, Presentation, Workflow } from "lucide-react";
import { mediaFile } from "@/lib/portfolio";
import type { Project } from "@/payload-types";

const previewableTypes = new Set([
  "application/pdf", "image/jpeg", "image/png", "image/webp", "image/gif", "image/avif",
]);

const icons = {
  code: Github,
  cad: Box,
  diagram: Workflow,
  pdf: FileText,
  presentation: Presentation,
  image: ImageIcon,
  link: Link2,
};

export default function ProjectResources({ resources }: { resources: Project["resources"] }) {
  const items = (resources ?? []).flatMap((resource) => {
    const uploaded = resource.source === "file";
    const href = uploaded ? mediaFile(resource.file)?.src : resource.url;
    const file = typeof resource.file === "object" ? resource.file : null;
    const canPreview = !uploaded || previewableTypes.has(file?.mimeType ?? "");
    return href ? [{ ...resource, href, canPreview }] : [];
  });

  if (!items.length) return null;

  return (
    <section aria-label="Project resources" className="mt-5">
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {items.map(({ id, label, kind, href, canPreview }, index) => {
          const Icon = icons[kind] ?? Link2;
          const ActionIcon = canPreview ? ArrowUpRight : Download;

          return (
            <li key={id ?? index} className="max-w-full">
              <a
                href={href}
                target={canPreview ? "_blank" : undefined}
                download={!canPreview || undefined}
                rel="noopener noreferrer"
                className="site-link group inline-flex min-h-8 max-w-full items-center gap-1.5 text-sm"
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                <span className="min-w-0 wrap-anywhere font-medium text-foreground underline decoration-border underline-offset-4 group-hover:decoration-current group-focus-visible:decoration-current">{label}</span>
                <ActionIcon aria-hidden="true" className="size-3 shrink-0" />
                <span className="sr-only"> {canPreview ? "(opens in a new tab)" : "(download)"}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
