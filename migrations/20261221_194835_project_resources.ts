import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_resources_kind" AS ENUM('code', 'cad', 'diagram', 'pdf', 'presentation', 'image', 'link');
  CREATE TYPE "public"."enum_projects_resources_source" AS ENUM('url', 'file');
  CREATE TYPE "public"."enum__projects_v_version_resources_kind" AS ENUM('code', 'cad', 'diagram', 'pdf', 'presentation', 'image', 'link');
  CREATE TYPE "public"."enum__projects_v_version_resources_source" AS ENUM('url', 'file');
  CREATE TABLE "projects_resources" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "kind" "enum_projects_resources_kind" DEFAULT 'link',
    "source" "enum_projects_resources_source" DEFAULT 'url',
    "url" varchar,
    "file_id" integer
  );

  CREATE TABLE "_projects_v_version_resources" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "kind" "enum__projects_v_version_resources_kind" DEFAULT 'link',
    "source" "enum__projects_v_version_resources_source" DEFAULT 'url',
    "url" varchar,
    "file_id" integer,
    "_uuid" varchar
  );

  ALTER TABLE "projects_resources" ADD CONSTRAINT "projects_resources_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_resources" ADD CONSTRAINT "projects_resources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_resources" ADD CONSTRAINT "_projects_v_version_resources_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_resources" ADD CONSTRAINT "_projects_v_version_resources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_resources_order_idx" ON "projects_resources" USING btree ("_order");
  CREATE INDEX "projects_resources_parent_id_idx" ON "projects_resources" USING btree ("_parent_id");
  CREATE INDEX "projects_resources_file_idx" ON "projects_resources" USING btree ("file_id");
  CREATE INDEX "_projects_v_version_resources_order_idx" ON "_projects_v_version_resources" USING btree ("_order");
  CREATE INDEX "_projects_v_version_resources_parent_id_idx" ON "_projects_v_version_resources" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_resources_file_idx" ON "_projects_v_version_resources" USING btree ("file_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "projects_resources" CASCADE;
  DROP TABLE "_projects_v_version_resources" CASCADE;
  DROP TYPE "public"."enum_projects_resources_kind";
  DROP TYPE "public"."enum_projects_resources_source";
  DROP TYPE "public"."enum__projects_v_version_resources_kind";
  DROP TYPE "public"."enum__projects_v_version_resources_source";`)
}
