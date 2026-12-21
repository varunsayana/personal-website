import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { mediaFile } from "@/lib/portfolio";
import { Card, CardContent } from "@/components/ui/Card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";

import type { Experience as ExperienceEntry } from "@/payload-types";

function Timeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <Card>
      <CardContent className="p-0">
        <ul className="ml-7 border-l py-1 sm:ml-10">
          {entries.map((entry) => {
            const logo = mediaFile(entry.organizationLogo);
            const bullets = (entry.description ?? "")
              .split(/\r?\n/)
              .map((line) => line.trim())
              .filter(Boolean);
            return (
              <li key={entry.id} className="relative ml-7 py-4 sm:ml-9 sm:py-5">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.875rem] top-4 grid size-9 sm:-left-15 sm:top-5 sm:size-12 place-items-center overflow-hidden rounded-full border bg-muted text-sm"
                >
                  {logo ? (
                    <Image src={logo.src} alt="" fill sizes="(min-width: 640px) 48px, 36px" className="object-contain" />
                  ) : entry.organization[0]}
                </span>
                <div className="flex min-w-0 flex-col gap-1.5 pr-4 sm:pr-6">
                  <h2 className="text-base font-semibold leading-none">
                    {entry.organization}
                  </h2>
                  <div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
                      <p className="text-sm font-medium leading-snug text-muted-foreground">
                        {entry.role}
                      </p>
                      <p className="text-xs tabular-nums text-muted-foreground">
                        {entry.period}
                      </p>
                    </div>
                    {bullets.length > 0 && (
                      <ul className="ml-4 mt-2.5 list-outside list-disc space-y-1">
                        {bullets.map((bullet, index) => (
                          <li key={index} className="text-sm leading-relaxed">{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {!!entry.links?.length && (
                      <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${entry.organization} links`}>
                        {entry.links.map(({ id, label, url }) => (
                          <li key={id ?? url} className="min-w-0 max-w-full">
                            <a href={url} target="_blank" rel="noopener noreferrer" className="site-link inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1.5 text-xs hover:bg-muted">
                              <span className="break-words">{label}</span>
                              <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

export default function Experience({
  entries,
}: {
  entries: ExperienceEntry[];
}) {
  const work = entries.filter((entry) => entry.kind === "work");
  const education = entries.filter((entry) => entry.kind === "education");
  if (!entries.length) return null;
  return (
    <Tabs defaultValue={work.length ? "work" : "education"}>
      <TabsList
        aria-label="Experience"
        className="grid h-10 w-full grid-cols-2"
      >
        <TabsTrigger value="work" disabled={!work.length}>
          Experience
        </TabsTrigger>
        <TabsTrigger value="education" disabled={!education.length}>
          Education
        </TabsTrigger>
      </TabsList>
      <TabsContent value="work">
        <Timeline entries={work} />
      </TabsContent>
      <TabsContent value="education">
        <Timeline entries={education} />
      </TabsContent>
    </Tabs>
  );
}
