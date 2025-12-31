import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767171078687 implements MigrationInterface {
  name = 'Migration1767171078687';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "description"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "description_ar"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "name_ar"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "image_url"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD "visibility" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP COLUMN "visibility"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "image_url" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "name_ar" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "description_ar" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "description" character varying`,
    );
  }
}
