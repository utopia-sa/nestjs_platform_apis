import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1776613076891 implements MigrationInterface {
  name = 'Migration1776613076891';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // await queryRunner.query(
    //   `ALTER TYPE "utopia_platform"."profile_status_enum" RENAME TO "profile_status_enum_old"`,
    // );
    // await queryRunner.query(
    //   `CREATE TYPE "utopia_platform"."profile_status_enum" AS ENUM('init', 'init_update', 'update', 'approved', 'rejected')`,
    // );
    // await queryRunner.query(
    //   `ALTER TABLE "utopia_platform"."profile_change_requests" ALTER COLUMN "status" TYPE "utopia_platform"."profile_status_enum"
    //   USING "status"::"text"::"utopia_platform"."profile_status_enum"`,
    // );
    // await queryRunner.query(
    //   `DROP TYPE "utopia_platform"."profile_status_enum_old"`,
    // );
    // await queryRunner.query(
    //   `ALTER TABLE "utopia_platform"."profile_change_requests" ALTER COLUMN "status" DROP NOT NULL`,
    // );
    // await queryRunner.query(
    //   `ALTER TYPE "utopia_platform"."profile_status_enum" RENAME TO "profile_status_enum_old"`,
    // );
    // await queryRunner.query(
    //   `CREATE TYPE "utopia_platform"."profile_status_enum" AS ENUM('init', 'init_update', 'update', 'approved', 'rejected')`,
    // );
    // await queryRunner.query(
    //   `ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" DROP DEFAULT`,
    // );
    // await queryRunner.query(
    //   `ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" TYPE "utopia_platform"."profile_status_enum" USING "status"::"text"::"utopia_platform"."profile_status_enum"`,
    // );
    // await queryRunner.query(
    //   `ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" SET DEFAULT 'init'`,
    // );
    // await queryRunner.query(
    //   `DROP TYPE "utopia_platform"."profile_status_enum_old"`,
    // );
    // await queryRunner.query(
    //   `ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" DROP NOT NULL`,
    // );

    // 1. Rename old enum
    await queryRunner.query(`
    ALTER TYPE "utopia_platform"."profile_status_enum"
    RENAME TO "profile_status_enum_old"
  `);

    // 2. Create new enum
    await queryRunner.query(`
    CREATE TYPE "utopia_platform"."profile_status_enum"
    AS ENUM ('init', 'init_update', 'update', 'approved', 'rejected')
  `);

    // 3. Fix invalid values BEFORE casting (IMPORTANT)
    // If old enum didn't have 'update', map values safely
    await queryRunner.query(`
    UPDATE "utopia_platform"."profile_change_requests"
    SET "status" = 'rejected'
    WHERE "status" IN ( 'updated')
  `);

    await queryRunner.query(`
    UPDATE "utopia_platform"."business_profiles"
    SET "status" = 'rejected'
    WHERE "status" IN ('updated')
  `);

    // 4. Drop defaults to avoid dependency issues
    await queryRunner.query(`
    ALTER TABLE "utopia_platform"."business_profiles"
    ALTER COLUMN "status" DROP DEFAULT
  `);

    // 5. Convert ALL columns using the old enum

    await queryRunner.query(`
    ALTER TABLE "utopia_platform"."profile_change_requests"
    ALTER COLUMN "status"
    TYPE "utopia_platform"."profile_status_enum"
    USING "status"::text::"utopia_platform"."profile_status_enum"
  `);

    await queryRunner.query(`
    ALTER TABLE "utopia_platform"."business_profiles"
    ALTER COLUMN "status"
    TYPE "utopia_platform"."profile_status_enum"
    USING "status"::text::"utopia_platform"."profile_status_enum"
  `);

    // 6. Restore defaults
    await queryRunner.query(`
    ALTER TABLE "utopia_platform"."business_profiles"
    ALTER COLUMN "status" SET DEFAULT 'init'
  `);

    // 7. NOW it's safe to drop old enum

    await queryRunner.query(`
    drop table "utopia_platform".business_profile_history;
    `);

    await queryRunner.query(`
        DROP TYPE "utopia_platform"."profile_status_enum_old"
      `);

    // 8. Optional: relax constraints
    await queryRunner.query(`
    ALTER TABLE "utopia_platform"."profile_change_requests"
    ALTER COLUMN "status" DROP NOT NULL
  `);

    await queryRunner.query(`
    ALTER TABLE "utopia_platform"."business_profiles"
    ALTER COLUMN "status" DROP NOT NULL
  `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" SET NOT NULL`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."profile_status_enum_old" AS ENUM('init', 'updated', 'approved', 'rejected')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" TYPE "utopia_platform"."profile_status_enum_old" USING "status"::"text"::"utopia_platform"."profile_status_enum_old"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profiles" ALTER COLUMN "status" SET DEFAULT 'init'`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."profile_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."profile_status_enum_old" RENAME TO "profile_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profile_change_requests" ALTER COLUMN "status" SET NOT NULL`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."profile_status_enum_old" AS ENUM('init', 'updated', 'approved', 'rejected')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profile_change_requests" ALTER COLUMN "status" TYPE "utopia_platform"."profile_status_enum_old" USING "status"::"text"::"utopia_platform"."profile_status_enum_old"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."profile_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."profile_status_enum_old" RENAME TO "profile_status_enum"`,
    );
  }
}
