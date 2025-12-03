import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1764773124937 implements MigrationInterface {
  name = 'Migration1764773124937';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."otps_purpose_enum" RENAME TO "otps_purpose_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."otps_purpose_enum" AS ENUM('account_registration', 'password_reset', 'login')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ALTER COLUMN "purpose" TYPE "utopia_platform"."otps_purpose_enum" USING "purpose"::"text"::"utopia_platform"."otps_purpose_enum"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."otps_purpose_enum_old"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."otps_purpose_enum_old" AS ENUM('account_verification', 'password_reset', 'login')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ALTER COLUMN "purpose" TYPE "utopia_platform"."otps_purpose_enum_old" USING "purpose"::"text"::"utopia_platform"."otps_purpose_enum_old"`,
    );
    await queryRunner.query(`DROP TYPE "utopia_platform"."otps_purpose_enum"`);
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."otps_purpose_enum_old" RENAME TO "otps_purpose_enum"`,
    );
  }
}
