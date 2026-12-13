import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getPayload } from "payload";
import type { Media } from "@/payload-types";
import { socialLinks } from "./social-links";

const getCMS = cache(async () => {
  await connection();
  if (!process.env.DATABASE_URL && process.env.NODE_ENV === "development")
    return null;
  const { default: config } = await import("@/payload.config");
  return getPayload({ config });
});

export function mediaFile(media?: Media | number | null) {
  if (!media || typeof media === "number" || !media.url) return null;
  return {
    src: media.url,
    alt: media.alt ?? "",
    width: media.width,
    height: media.height,
  };
}

export const getProfile = cache(async () => {
  const cms = await getCMS();
  const profile =
    cms &&
    (await cms.findGlobal({
      slug: "profile",
      depth: 1,
      overrideAccess: false,
    }));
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
  const cms = await getCMS();
  if (!cms) return [];
  const result = await cms.find({
    collection: "experience",
    where: { _status: { equals: "published" } },
    sort: ["order", "id"],
    depth: 0,
    pagination: false,
    overrideAccess: false,
  });
  return result.docs;
}

export async function getProjects() {
  const cms = await getCMS();
  if (!cms) return [];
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

export type ProjectSummary = Awaited<ReturnType<typeof getProjects>>[number];

export const getProject = cache(async (slug: string) => {
  const cms = await getCMS();
  if (!cms) return null;
  const result = await cms.find({
    collection: "projects",
    where: { slug: { equals: slug }, _status: { equals: "published" } },
    depth: 2,
    limit: 1,
    overrideAccess: false,
  });
  return result.docs[0] ?? null;
});
