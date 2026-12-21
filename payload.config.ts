import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig, type Access, type CollectionConfig, type GlobalConfig } from "payload";
import sharp from "sharp";

const root = path.dirname(fileURLToPath(import.meta.url));
const readPublished: Access = ({ req }) =>
  req.user ? true : { _status: { equals: "published" } };

const users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email" },
  fields: [],
};

const media: CollectionConfig = {
  slug: "media",
  access: { read: () => true },
  upload: {
    staticDir: process.env.MEDIA_DIR || path.join(root, "media"),
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "application/pdf",
      "application/zip", "application/x-zip-compressed", "model/stl", "model/step",
      "application/vnd.ms-pki.stl",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ],
  },
  fields: [{ name: "alt", label: "Alternative text", type: "text" }],
};

const experience: CollectionConfig = {
  slug: "experience",
  admin: { useAsTitle: "organization", defaultColumns: ["organization", "role", "kind", "order"] },
  versions: { drafts: true },
  access: { read: readPublished },
  defaultSort: "order",
  fields: [
    { name: "kind", type: "select", required: true, options: ["work", "education"] },
    { name: "organization", type: "text", required: true },
    { name: "organizationLogo", label: "Organization logo", type: "upload", relationTo: "media", filterOptions: { mimeType: { contains: "image/" } } },
    { name: "role", type: "text", required: true },
    { name: "period", type: "text", required: true },
    { name: "description", type: "textarea", admin: { description: "Enter one bullet per line." } },
    {
      name: "links",
      label: "Link cards",
      type: "array",
      admin: { description: "Add links to papers, project sites, or other work." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "url", type: "text", required: true, validate: webUrl },
      ],
    },
    { name: "order", type: "number", required: true, defaultValue: 0 },
  ],
};

const projects: CollectionConfig = {
  slug: "projects",
  admin: { useAsTitle: "title", defaultColumns: ["title", "featured", "order", "_status"] },
  versions: { drafts: true },
  access: { read: readPublished },
  defaultSort: "order",
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug", type: "text", required: true, unique: true,
      validate: (value: unknown) => typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
        ? true : "Use lowercase words or numbers separated by hyphens.",
    },
    { name: "summary", type: "textarea", required: true },
    { name: "cover", type: "upload", relationTo: "media", filterOptions: { mimeType: { like: "image/" } } },
    { name: "technologies", type: "array", fields: [{ name: "name", type: "text", required: true }] },
    {
      name: "resources",
      type: "array",
      admin: { description: "Add links or uploads. ZIP archives work for native CAD and schematic formats." },
      fields: [
        { name: "label", type: "text", required: true },
        {
          name: "kind", type: "select", required: true, defaultValue: "link",
          options: [
            { label: "GitHub / source code", value: "code" },
            { label: "CAD / 3D model", value: "cad" },
            { label: "Schematic / layout / hardware diagram", value: "diagram" },
            { label: "PDF report", value: "pdf" },
            { label: "Presentation", value: "presentation" },
            { label: "Image", value: "image" },
            { label: "Other", value: "link" },
          ],
        },
        { name: "source", type: "select", required: true, defaultValue: "url", options: [
          { label: "External link", value: "url" },
          { label: "Uploaded file", value: "file" },
        ] },
        {
          name: "url", type: "text", required: true,
          validate: (value: string | null | undefined) => value?.trim() ? webUrl(value) : "Enter a URL.",
          admin: { condition: (_data, siblingData) => siblingData.source === "url" },
        },
        {
          name: "file", type: "upload", relationTo: "media", required: true,
          admin: { condition: (_data, siblingData) => siblingData.source === "file" },
        },
      ],
    },
    { name: "body", type: "richText" },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "order", type: "number", required: true, defaultValue: 0 },
  ],
};

function webUrl(value: string | null | undefined) {
  if (!value) return true;
  try {
    if (["https:", "http:"].includes(new URL(value).protocol)) return true;
  } catch {
    // Show the same field error for malformed URLs and unsupported schemes.
  }
  return "Enter a full HTTP or HTTPS URL.";
}

const profile: GlobalConfig = {
  slug: "profile",
  access: { read: () => true },
  fields: [
    { name: "greeting", type: "text", defaultValue: "Hey, I'm Varun 👋" },
    { name: "description", type: "text", defaultValue: "ECE @ UGA 🐶 · Satellites 🛰️ · AI/ML 🤖" },
    { name: "location", type: "text", defaultValue: "Atlanta, Georgia 🍑" },
    {
      name: "timezone", type: "text", defaultValue: "America/New_York",
      validate: (value: unknown) => {
        if (!value) return true;
        try {
          new Intl.DateTimeFormat("en", { timeZone: String(value) });
          return true;
        } catch {
          return "Use an IANA time zone such as America/New_York.";
        }
      },
    },
    { name: "photo", type: "upload", relationTo: "media", filterOptions: { mimeType: { like: "image/" } } },
    { name: "resume", type: "upload", relationTo: "media", filterOptions: { mimeType: { equals: "application/pdf" } } },
    { name: "linkedInUrl", label: "LinkedIn URL", type: "text", validate: webUrl, defaultValue: "https://linkedin.com/in/varunsayana" },
    { name: "githubUrl", label: "GitHub URL", type: "text", validate: webUrl, defaultValue: "https://github.com/varunsayana" },
    { name: "email", type: "email", defaultValue: "contact@varunsayana.com" },
    { name: "bookingUrl", label: "Booking URL", type: "text", validate: webUrl },
  ],
};

export default buildConfig({
  admin: {
    user: users.slug,
    importMap: { baseDir: root, importMapFile: path.join(root, "app/(payload)/admin/importMap.js") },
  },
  collections: [users, media, experience, projects],
  globals: [profile],
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL },
    migrationDir: path.join(root, "migrations"),
    push: false,
  }),
  secret: process.env.PAYLOAD_SECRET || "",
  sharp,
  typescript: { outputFile: path.join(root, "payload-types.ts") },
});
