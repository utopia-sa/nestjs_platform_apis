import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766307642098 implements MigrationInterface {
  name = 'Migration1766307642098';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" ADD "role" character varying NOT NULL DEFAULT 'USER'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ALTER COLUMN "name" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ALTER COLUMN "name_ar" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ALTER COLUMN "name_ar" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ALTER COLUMN "description" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ALTER COLUMN "description_ar" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."favorites" ADD CONSTRAINT "UQ_2a860b6e7d3f21fcf0b8bdb4cf2" UNIQUE ("user_id", "package_id")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."favorites" DROP CONSTRAINT "UQ_2a860b6e7d3f21fcf0b8bdb4cf2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ALTER COLUMN "description_ar" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ALTER COLUMN "description" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ALTER COLUMN "name_ar" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ALTER COLUMN "name_ar" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ALTER COLUMN "name" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "role"`,
    );
  }
}
