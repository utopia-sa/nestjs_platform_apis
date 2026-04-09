import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1775743891963 implements MigrationInterface {
    name = 'Migration1775743891963'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_profile_user"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_business_profile_user"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "FK_user_role"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."role_platforms" DROP CONSTRAINT "FK_role_platforms_platform"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."role_platforms" DROP CONSTRAINT "FK_role_platforms_role"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_UNIQUE_ROLE_NAME"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."profile_status_enum" AS ENUM('init', 'updated', 'approved', 'rejected')`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."business_profile_history" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "action" "utopia_platform"."profile_status_enum" NOT NULL, "reason" text, "field_name" character varying, "old_value" jsonb, "new_value" jsonb, "snapshot" jsonb, "business_profile_id" uuid NOT NULL, "performed_by_id" uuid, CONSTRAINT "PK_3b4722f99e8215cf4fa3eabf6aa" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."platforms" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."roles" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "rejection_reason" text`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "pending_data" jsonb`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."roles" ADD CONSTRAINT "UQ_648e3f5447f725579d7d4ffdfb7" UNIQUE ("name")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "UQ_9e432b7df0d182f8d292902d1a2" UNIQUE ("user_id")`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."business_profiles_status_enum" RENAME TO "business_profiles_status_enum_old"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."profile_status_enum" AS ENUM('init', 'updated', 'approved', 'rejected')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" TYPE "utopia_platform"."profile_status_enum" USING "status"::"text"::"utopia_platform"."profile_status_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" SET DEFAULT 'init'`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."business_profiles_status_enum_old"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "UQ_1ceee77c549695cfc7c246224ef" UNIQUE ("user_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_7954ca25df97ac76b133d8ec07" ON "utopia_platform"."role_platforms" ("role_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_cc1b83eece763fbf6020fe163a" ON "utopia_platform"."role_platforms" ("platform_id") `);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_9e432b7df0d182f8d292902d1a2" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_1ceee77c549695cfc7c246224ef" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "FK_a2cecd1a3531c0b041e29ba46e1" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profile_history" ADD CONSTRAINT "FK_49c35d7b26e590a147258d214c3" FOREIGN KEY ("business_profile_id") REFERENCES "utopia_platform"."business_profiles"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profile_history" ADD CONSTRAINT "FK_64f78175838092020a1cccf40ea" FOREIGN KEY ("performed_by_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."role_platforms" ADD CONSTRAINT "FK_7954ca25df97ac76b133d8ec070" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."roles"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."role_platforms" ADD CONSTRAINT "FK_cc1b83eece763fbf6020fe163a3" FOREIGN KEY ("platform_id") REFERENCES "utopia_platform"."platforms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."role_platforms" DROP CONSTRAINT "FK_cc1b83eece763fbf6020fe163a3"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."role_platforms" DROP CONSTRAINT "FK_7954ca25df97ac76b133d8ec070"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profile_history" DROP CONSTRAINT "FK_64f78175838092020a1cccf40ea"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profile_history" DROP CONSTRAINT "FK_49c35d7b26e590a147258d214c3"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "FK_a2cecd1a3531c0b041e29ba46e1"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_1ceee77c549695cfc7c246224ef"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_9e432b7df0d182f8d292902d1a2"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_cc1b83eece763fbf6020fe163a"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_7954ca25df97ac76b133d8ec07"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "UQ_1ceee77c549695cfc7c246224ef"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."business_profiles_status_enum_old" AS ENUM('init', 'pending', 'approved', 'rejected')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" TYPE "utopia_platform"."business_profiles_status_enum_old" USING "status"::"text"::"utopia_platform"."business_profiles_status_enum_old"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" SET DEFAULT 'init'`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."profile_status_enum"`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."business_profiles_status_enum_old" RENAME TO "business_profiles_status_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "UQ_9e432b7df0d182f8d292902d1a2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."roles" DROP CONSTRAINT "UQ_648e3f5447f725579d7d4ffdfb7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "pending_data"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "rejection_reason"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."roles" ADD "description" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."platforms" ADD "description" character varying`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."business_profile_history"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."profile_status_enum"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_UNIQUE_ROLE_NAME" ON "utopia_platform"."roles" ("name") `);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."role_platforms" ADD CONSTRAINT "FK_role_platforms_role" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."roles"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."role_platforms" ADD CONSTRAINT "FK_role_platforms_platform" FOREIGN KEY ("platform_id") REFERENCES "utopia_platform"."platforms"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "FK_user_role" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."roles"("id") ON DELETE SET NULL ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_business_profile_user" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_profile_user" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

}
