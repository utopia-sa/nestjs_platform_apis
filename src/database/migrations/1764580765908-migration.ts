import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1764580765908 implements MigrationInterface {
  name = 'Migration1764580765908';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE "utopia_platform"."users" SET identifier = email;`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "email"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "UQ_a000cca60bcf04454e727699490"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "phone"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "type" character varying NOT NULL DEFAULT 'email'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ALTER COLUMN "identifier" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" DROP CONSTRAINT "UQ_a90fbe6bb3b5771e3198ec5ae5d"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" ADD CONSTRAINT "UQ_a90fbe6bb3b5771e3198ec5ae5d" UNIQUE ("identifier")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ALTER COLUMN "identifier" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "type"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "phone" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "UQ_a000cca60bcf04454e727699490" UNIQUE ("phone")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "email" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email")`,
    );
  }
}
