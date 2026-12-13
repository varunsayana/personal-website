import { Card, CardContent } from "@/components/ui/Card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";

import type { Experience as ExperienceEntry } from "@/payload-types";

function Timeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <Card>
      <CardContent className="p-0">
        <ul className="ml-10 border-l">
          {entries.map((entry) => (
            <li key={entry.id} className="relative ml-10 py-4">
              <span
                aria-hidden="true"
                className="absolute -left-16 top-4 grid size-12 place-items-center rounded-full border bg-muted text-sm"
              >
                {entry.organization[0]}
              </span>
              <div className="flex flex-1 flex-col justify-start gap-2">
                <h2 className="text-base font-semibold leading-none">
                  {entry.organization}
                </h2>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-sm font-medium leading-none text-muted-foreground">
                      {entry.role}
                    </p>
                    <p className="whitespace-nowrap pr-8 text-xs tabular-nums text-muted-foreground">
                      {entry.period}
                    </p>
                  </div>
                  {entry.description && (
                    <ul className="ml-4 mt-2 list-outside list-disc">
                      <li className="pr-8 text-sm">{entry.description}</li>
                    </ul>
                  )}
                </div>
              </div>
            </li>
          ))}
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
        className="mb-2 grid w-full grid-cols-2"
      >
        <TabsTrigger value="work" disabled={!work.length}>
          Work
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
