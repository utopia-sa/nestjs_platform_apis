import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765271805064 implements MigrationInterface {
  name = 'Migration1765271805064';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" RENAME COLUMN "is_enable" TO "is_enabled"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "type"`,
    );
    await queryRunner.query(`DROP TYPE "utopia_platform"."users_type_enum"`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "type" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "is_enabled" SET DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "is_enabled" SET DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "type"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."users_type_enum" AS ENUM('Email', 'Phone')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "type" "utopia_platform"."users_type_enum" NOT NULL DEFAULT 'Email'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" RENAME COLUMN "is_enabled" TO "is_enable"`,
    );
  }
}
