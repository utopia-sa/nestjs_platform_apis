import { MigrationInterface, QueryRunner } from 'typeorm';

export class DynamicRoleRefactor1776000000000 implements MigrationInterface {
  name = 'DynamicRoleRefactor1776000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1. Create role_platforms join table
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."role_platforms" ("role_id" uuid NOT NULL, "platform_id" uuid NOT NULL, CONSTRAINT "PK_role_platforms" PRIMARY KEY ("role_id", "platform_id"))`,
    );

    // 2. Map existing roles to their platforms in the new join table
    await queryRunner.query(
      `INSERT INTO "utopia_platform"."role_platforms" ("role_id", "platform_id") SELECT ur.id, p.id FROM "utopia_platform"."user_roles" ur JOIN "utopia_platform"."platforms" p ON ur.platform = p.name`,
    );

    // 3. Prepare users table for the new single role relationship
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "role_id" uuid`,
    );

    // 4. Migrate user roles from user_platforms to the users table
    // We pick one role per user if multiple exist (as per the "one role" requirement)
    await queryRunner.query(
      `UPDATE "utopia_platform"."users" u SET "role_id" = (SELECT role_id FROM "utopia_platform"."user_platforms" up WHERE up.user_id = u.id LIMIT 1)`,
    );

    // 5. Add user_id directly to profiles and business_profiles
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD "user_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" ADD "user_id" uuid`,
    );

    // 6. Populate user_id in profiles from the intermediate user_platforms table
    await queryRunner.query(
      `UPDATE "utopia_platform"."profiles" p SET "user_id" = (SELECT user_id FROM "utopia_platform"."user_platforms" up WHERE up.id = p.user_platform_id)`,
    );
    await queryRunner.query(
      `UPDATE "utopia_platform"."business_profiles" bp SET "user_id" = (SELECT user_id FROM "utopia_platform"."user_platforms" up WHERE up.id = bp.user_platform_id)`,
    );

    // 7. Establish new foreign key constraints
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "FK_user_role" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."user_roles"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_profile_user" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_business_profile_user" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."role_platforms" ADD CONSTRAINT "FK_role_platforms_role" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."user_roles"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."role_platforms" ADD CONSTRAINT "FK_role_platforms_platform" FOREIGN KEY ("platform_id") REFERENCES "utopia_platform"."platforms"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );

    // 8. Cleanup: Remove old columns and the intermediate table
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP COLUMN "user_platform_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "user_platform_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_roles" DROP COLUMN "platform"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."user_platforms"`);

    // 9. Final rename of user_roles table to roles
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."user_roles" RENAME TO "roles"`,
    );

    // 10. Normalize role names to match RoleEnum (Admin, User, Agent)
    await queryRunner.query(
      `UPDATE "utopia_platform"."roles" SET "name" = 'Admin' WHERE "name" IN ('ADMIN', 'DASHBOARD_ADMIN', 'Admin')`,
    );
    await queryRunner.query(
      `UPDATE "utopia_platform"."roles" SET "name" = 'User' WHERE "name" IN ('USER', 'B2C_USER', 'User')`,
    );
    await queryRunner.query(
      `UPDATE "utopia_platform"."roles" SET "name" = 'Agent' WHERE "name" IN ('AGENT', 'B2B_AGENT', 'Agent')`,
    );

    // 11. Merge duplicate roles into canonical ones (those with first created ID)
    // Re-point users to canonical role IDs
    await queryRunner.query(`
            UPDATE "utopia_platform"."users" u
            SET "role_id" = cr.canonical_id
            FROM (
                SELECT DISTINCT ON (name) name, id as canonical_id
                FROM "utopia_platform"."roles"
                ORDER BY name, id ASC
            ) cr
            JOIN "utopia_platform"."roles" r ON r.name = cr.name
            WHERE u.role_id = r.id AND u.role_id != cr.canonical_id
        `);

    // Re-point pending_users to canonical role IDs (if table exists)
    await queryRunner.query(`
            DO $$ 
            BEGIN
                IF EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'utopia_platform' AND table_name = 'pending_users') THEN
                    EXECUTE 'UPDATE "utopia_platform"."pending_users" pu
                    SET "role_id" = cr.canonical_id
                    FROM (
                        SELECT DISTINCT ON (name) name, id as canonical_id
                        FROM "utopia_platform"."roles"
                        ORDER BY name, id ASC
                    ) cr
                    JOIN "utopia_platform"."roles" r ON r.name = cr.name
                    WHERE pu.role_id = r.id AND pu.role_id != cr.canonical_id';
                END IF;
            END $$;
        `);

    // Re-point role_platforms to canonical role IDs
    await queryRunner.query(`
            UPDATE "utopia_platform"."role_platforms" rp
            SET "role_id" = cr.canonical_id
            FROM (
                SELECT DISTINCT ON (name) name, id as canonical_id
                FROM "utopia_platform"."roles"
                ORDER BY name, id ASC
            ) cr
            JOIN "utopia_platform"."roles" r ON r.name = cr.name
            WHERE rp.role_id = r.id AND rp.role_id != cr.canonical_id
        `);

    // 12. Deduplicate role_platforms (remove duplicate role-platform pairs)
    await queryRunner.query(`
            DELETE FROM "utopia_platform"."role_platforms"
            WHERE ctid NOT IN (
                SELECT MIN(ctid)
                FROM "utopia_platform"."role_platforms"
                GROUP BY role_id, platform_id
            )
        `);

    // 13. Delete non-canonical duplicate roles
    await queryRunner.query(`
            DELETE FROM "utopia_platform"."roles"
            WHERE id NOT IN (
                SELECT DISTINCT ON (name) id
                FROM "utopia_platform"."roles"
                ORDER BY name, id ASC
            )
        `);

    // 14. Final constraints
    await queryRunner.query(
      `DROP INDEX IF EXISTS "utopia_platform"."UQ_unique_role_name_platform"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_ROLE_NAME" ON "utopia_platform"."roles" ("name")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Implementation of down migration if needed, but for now we focus on up.
    // Reverting this complex refactor would involve recreating user_platforms and redistributing roles/profiles.
  }
}
