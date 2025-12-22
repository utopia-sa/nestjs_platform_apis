import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766393152820 implements MigrationInterface {
  name = 'Migration1766393152820';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "title"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "title_ar"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_types" ADD "unique_key" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "name_ar" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "image_url" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_d87f89309fde9d56cb4db9bfbcf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "description" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "description_ar" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "course_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe" UNIQUE ("course_id", "accommodation_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_d87f89309fde9d56cb4db9bfbcf" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_d87f89309fde9d56cb4db9bfbcf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "course_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "description_ar" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "description" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe" UNIQUE ("course_id", "accommodation_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_d87f89309fde9d56cb4db9bfbcf" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "image_url"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "name_ar"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_types" DROP COLUMN "unique_key"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "title_ar" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "title" character varying NOT NULL`,
    );
  }
}
