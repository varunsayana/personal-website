import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experience" ADD COLUMN "organization_logo_id" integer;
  ALTER TABLE "_experience_v" ADD COLUMN "version_organization_logo_id" integer;
  ALTER TABLE "experience" ADD CONSTRAINT "experience_organization_logo_id_media_id_fk" FOREIGN KEY ("organization_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experience_v" ADD CONSTRAINT "_experience_v_version_organization_logo_id_media_id_fk" FOREIGN KEY ("version_organization_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "experience_organization_logo_idx" ON "experience" USING btree ("organization_logo_id");
  CREATE INDEX "_experience_v_version_version_organization_logo_idx" ON "_experience_v" USING btree ("version_organization_logo_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "experience" DROP CONSTRAINT "experience_organization_logo_id_media_id_fk";

  ALTER TABLE "_experience_v" DROP CONSTRAINT "_experience_v_version_organization_logo_id_media_id_fk";

  DROP INDEX "experience_organization_logo_idx";
  DROP INDEX "_experience_v_version_version_organization_logo_idx";
  ALTER TABLE "experience" DROP COLUMN "organization_logo_id";
  ALTER TABLE "_experience_v" DROP COLUMN "version_organization_logo_id";`)
}
