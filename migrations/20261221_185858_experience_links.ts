import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "experience_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar
  );

  CREATE TABLE "_experience_v_version_links" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "url" varchar,
    "_uuid" varchar
  );

  ALTER TABLE "experience_links" ADD CONSTRAINT "experience_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experience_v_version_links" ADD CONSTRAINT "_experience_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_experience_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "experience_links_order_idx" ON "experience_links" USING btree ("_order");
  CREATE INDEX "experience_links_parent_id_idx" ON "experience_links" USING btree ("_parent_id");
  CREATE INDEX "_experience_v_version_links_order_idx" ON "_experience_v_version_links" USING btree ("_order");
  CREATE INDEX "_experience_v_version_links_parent_id_idx" ON "_experience_v_version_links" USING btree ("_parent_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "experience_links" CASCADE;
  DROP TABLE "_experience_v_version_links" CASCADE;`)
}
