import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getPayload } from "payload";
import type { Experience, Media, Profile, Project } from "@/payload-types";
import snapshotData from "./portfolio-snapshot.json";
import { socialLinks } from "./social-links";

const previewCMS = process.env.NODE_ENV === "development"
  ? process.env.PORTFOLIO_CMS_URL
  : undefined;

async function readPreviewCMS<T>(path: string, query: Record<string, string>) {
  const url = new URL(path, previewCMS);
  url.search = new URLSearchParams(query).toString();
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`Homelab CMS preview request failed for ${path} (HTTP ${response.status})`);
  }

  return (await response.json()) as T;
}

const publishedPreviewQuery = {
  "where[_status][equals]": "published",
  sort: "order,id",
  depth: "1",
  pagination: "false",
};

const snapshot = snapshotData as unknown as {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
};
const useSnapshot = !previewCMS && !process.env.DATABASE_URL;

const getCMS = cache(async () => {
  await connection();
  const { default: config } = await import("@/payload.config");
  return getPayload({ config });
});

export function mediaFile(media?: Media | number | null) {
  if (!media || typeof media === "number" || !media.url) return null;
  const separator = media.url.includes("?") ? "&" : "?";
  const version = encodeURIComponent(`${media.id}-${media.updatedAt}`);
  return {
    src: media.url.startsWith("/portfolio-media/") ? media.url : `${media.url}${separator}v=${version}`,
    alt: media.alt ?? "",
    width: media.width,
    height: media.height,
  };
}

export const getProfile = cache(async () => {
  const cms = previewCMS || useSnapshot ? null : await getCMS();
  const profile = previewCMS
    ? await readPreviewCMS<Profile>("/api/globals/profile", { depth: "1" })
    : cms
      ? await cms.findGlobal({ slug: "profile", depth: 1, overrideAccess: false })
      : snapshot.profile;
  return {
    greeting: profile?.greeting ?? "Hey, I'm Varun 👋",
    description:
      profile?.description ?? "ECE @ UGA 🐶 · Satellites 🛰️ · AI/ML 🤖",
    location: profile?.location ?? "Atlanta, Georgia 🍑",
    timezone: profile?.timezone ?? "America/New_York",
    photo: mediaFile(profile?.photo) ?? {
      src: "/profile.JPG",
      alt: "Varun Sayana",
    },
    resume: mediaFile(profile?.resume)?.src,
    linkedin: profile ? profile.linkedInUrl : socialLinks.linkedin,
    github: profile ? profile.githubUrl : socialLinks.github,
    email: profile
      ? profile.email
        ? `mailto:${profile.email}`
        : null
      : socialLinks.email,
    bookingUrl: profile?.bookingUrl,
  };
});

export type PortfolioProfile = Awaited<ReturnType<typeof getProfile>>;

export async function getExperience() {
  if (previewCMS) {
    const { docs } = await readPreviewCMS<{ docs: Experience[] }>(
      "/api/experience", publishedPreviewQuery,
    );
    return docs;
  }
  if (useSnapshot) return snapshot.experience;
  const cms = await getCMS();
  const result = await cms.find({
    collection: "experience",
    where: { _status: { equals: "published" } },
    sort: ["order", "id"],
    depth: 1,
    pagination: false,
    overrideAccess: false,
  });
  return result.docs;
}

export type ProjectSummary = Pick<Project, "id" | "featured" | "title" | "slug" | "summary" | "cover" | "technologies">;

export async function getProjects(): Promise<ProjectSummary[]> {
  if (previewCMS) {
    const { docs } = await readPreviewCMS<{ docs: ProjectSummary[] }>(
      "/api/projects", publishedPreviewQuery,
    );
    return docs;
  }
  if (useSnapshot) return snapshot.projects;
  const cms = await getCMS();
  const result = await cms.find({
    collection: "projects",
    where: { _status: { equals: "published" } },
    sort: ["order", "id"],
    select: {
      featured: true,
      title: true,
      slug: true,
      summary: true,
      cover: true,
      technologies: true,
    },
    pagination: false,
    depth: 1,
    overrideAccess: false,
  });
  return result.docs;
}

export const getProject = cache(async (slug: string) => {
  if (previewCMS) {
    const { docs } = await readPreviewCMS<{ docs: Project[] }>("/api/projects", {
      "where[_status][equals]": "published",
      "where[slug][equals]": slug,
      depth: "2",
      limit: "1",
    });
    return docs[0] ?? null;
  }
  if (useSnapshot) return snapshot.projects.find((project) => project.slug === slug) ?? null;
  const cms = await getCMS();
  const result = await cms.find({
    collection: "projects",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    depth: 2,
    limit: 1,
    overrideAccess: false,
  });
  return result.docs[0] ?? null;
});
