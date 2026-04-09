import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1775725618835 implements MigrationInterface {
  name = 'Migration1775725618835';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_9e432b7df0d182f8d292902d1a2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_1ceee77c549695cfc7c246224ef"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "FK_08307dcc8cc99706fb58bcf1e3b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "FK_d959316ca9d07323c2f05a309bf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "FK_a2cecd1a3531c0b041e29ba46e1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "FK_d4fee3e7c428f256470c8a181cd"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_08307dcc8cc99706fb58bcf1e3"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_d959316ca9d07323c2f05a309b"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_IDENTIFIER_PLATFORM"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" RENAME COLUMN "user_id" TO "user_platform_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" RENAME COLUMN "user_id" TO "user_platform_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "PK_e3ef1e7928e598c720bf8711993"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "PK_d959316ca9d07323c2f05a309bf" PRIMARY KEY ("platforms_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "users_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "PK_d959316ca9d07323c2f05a309bf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "platforms_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "role_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "is_active"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "platform_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "b2b_profile_status"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."users_b2b_profile_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "id" uuid NOT NULL DEFAULT uuid_generate_v4()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "PK_94d4d75b7feac84b0e9186e7b40" PRIMARY KEY ("id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "created_date" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "updated_date" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "deleted_date" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "is_active" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."user_platforms_b2b_profile_status_enum" AS ENUM('init', 'pending', 'approved', 'rejected')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "b2b_profile_status" "utopia_platform"."user_platforms_b2b_profile_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "user_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "platform_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "role_id" uuid`,
    );

    // --- DATA MIGRATION START ---

    // 1. Migrate B2C Profiles to UserPlatforms
    await queryRunner.query(`
            INSERT INTO "utopia_platform"."user_platforms" ("user_id", "platform_id", "role_id", "is_active")
            SELECT DISTINCT p."user_platform_id", 
                   (SELECT id FROM "utopia_platform"."platforms" WHERE name = 'B2C' LIMIT 1),
                   (SELECT id FROM "utopia_platform"."user_roles" WHERE name = 'USER' AND platform = 'B2C' LIMIT 1),
                   true
            FROM "utopia_platform"."profiles" p
            WHERE p."user_platform_id" IS NOT NULL
        `);

    await queryRunner.query(`
            UPDATE "utopia_platform"."profiles" p
            SET "user_platform_id" = up.id
            FROM "utopia_platform"."user_platforms" up
            WHERE up."user_id" = p."user_platform_id" 
              AND up."platform_id" = (SELECT id FROM "utopia_platform"."platforms" WHERE name = 'B2C' LIMIT 1)
        `);

    // 2. Migrate B2B Profiles to UserPlatforms
    await queryRunner.query(`
            INSERT INTO "utopia_platform"."user_platforms" ("user_id", "platform_id", "role_id", "is_active", "b2b_profile_status")
            SELECT DISTINCT bp."user_platform_id", 
                   (SELECT id FROM "utopia_platform"."platforms" WHERE name = 'B2B' LIMIT 1),
                   (SELECT id FROM "utopia_platform"."user_roles" WHERE name = 'AGENT' AND platform = 'B2B' LIMIT 1),
                   true,
                   'init'::"utopia_platform"."user_platforms_b2b_profile_status_enum"
            FROM "utopia_platform"."business_profiles" bp
            WHERE bp."user_platform_id" IS NOT NULL
        `);

    await queryRunner.query(`
            UPDATE "utopia_platform"."business_profiles" bp
            SET "user_platform_id" = up.id
            FROM "utopia_platform"."user_platforms" up
            WHERE up."user_id" = bp."user_platform_id"
              AND up."platform_id" = (SELECT id FROM "utopia_platform"."platforms" WHERE name = 'B2B' LIMIT 1)
        `);

    // --- DATA MIGRATION END ---
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."otps_platform_enum" RENAME TO "otps_platform_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."otps_platform_enum" AS ENUM('B2B', 'B2C', 'DASHBOARD')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ALTER COLUMN "platform" TYPE "utopia_platform"."otps_platform_enum" USING "platform"::"text"::"utopia_platform"."otps_platform_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."otps_platform_enum_old"`,
    );
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."invite_tokens_platform_enum" RENAME TO "invite_tokens_platform_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."invite_tokens_platform_enum" AS ENUM('B2B', 'B2C', 'DASHBOARD')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."invite_tokens" ALTER COLUMN "platform" TYPE "utopia_platform"."invite_tokens_platform_enum" USING "platform"::"text"::"utopia_platform"."invite_tokens_platform_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."invite_tokens_platform_enum_old"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_IDENTIFIER" ON "utopia_platform"."users" ("identifier") WHERE deleted_date IS NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_fb8d94d3a3ab4b03829c534825c" FOREIGN KEY ("user_platform_id") REFERENCES "utopia_platform"."user_platforms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_c5629a8d68a3d0a2e2c84e92a05" FOREIGN KEY ("user_platform_id") REFERENCES "utopia_platform"."user_platforms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "FK_6bb29fdcf7225cba4b51882661c" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "FK_14e7598e87048be6ce7d68b9763" FOREIGN KEY ("platform_id") REFERENCES "utopia_platform"."platforms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "FK_5ddda3a93f00314580c6dee6194" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."user_roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "FK_5ddda3a93f00314580c6dee6194"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "FK_14e7598e87048be6ce7d68b9763"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "FK_6bb29fdcf7225cba4b51882661c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_c5629a8d68a3d0a2e2c84e92a05"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_fb8d94d3a3ab4b03829c534825c"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_IDENTIFIER"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."invite_tokens_platform_enum_old" AS ENUM('B2B', 'B2C')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."invite_tokens" ALTER COLUMN "platform" TYPE "utopia_platform"."invite_tokens_platform_enum_old" USING "platform"::"text"::"utopia_platform"."invite_tokens_platform_enum_old"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."invite_tokens_platform_enum"`,
    );
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."invite_tokens_platform_enum_old" RENAME TO "invite_tokens_platform_enum"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."otps_platform_enum_old" AS ENUM('B2B', 'B2C')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ALTER COLUMN "platform" TYPE "utopia_platform"."otps_platform_enum_old" USING "platform"::"text"::"utopia_platform"."otps_platform_enum_old"`,
    );
    await queryRunner.query(`DROP TYPE "utopia_platform"."otps_platform_enum"`);
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."otps_platform_enum_old" RENAME TO "otps_platform_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "role_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "platform_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "user_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "b2b_profile_status"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."user_platforms_b2b_profile_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "is_active"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "deleted_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "updated_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "created_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "PK_94d4d75b7feac84b0e9186e7b40"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP COLUMN "id"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."users_b2b_profile_status_enum" AS ENUM('init', 'pending', 'approved', 'rejected')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "b2b_profile_status" "utopia_platform"."users_b2b_profile_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "platform_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "is_active" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "role_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "platforms_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "PK_d959316ca9d07323c2f05a309bf" PRIMARY KEY ("platforms_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD "users_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "PK_d959316ca9d07323c2f05a309bf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "PK_e3ef1e7928e598c720bf8711993" PRIMARY KEY ("users_id", "platforms_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" RENAME COLUMN "user_platform_id" TO "user_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" RENAME COLUMN "user_platform_id" TO "user_id"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_IDENTIFIER_PLATFORM" ON "utopia_platform"."users" ("identifier", "platform_id") WHERE (deleted_date IS NULL)`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_d959316ca9d07323c2f05a309b" ON "utopia_platform"."user_platforms" ("platforms_id") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_08307dcc8cc99706fb58bcf1e3" ON "utopia_platform"."user_platforms" ("users_id") `,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "FK_d4fee3e7c428f256470c8a181cd" FOREIGN KEY ("platform_id") REFERENCES "utopia_platform"."platforms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "FK_a2cecd1a3531c0b041e29ba46e1" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."user_roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "FK_d959316ca9d07323c2f05a309bf" FOREIGN KEY ("platforms_id") REFERENCES "utopia_platform"."platforms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "FK_08307dcc8cc99706fb58bcf1e3b" FOREIGN KEY ("users_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_1ceee77c549695cfc7c246224ef" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_9e432b7df0d182f8d292902d1a2" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
