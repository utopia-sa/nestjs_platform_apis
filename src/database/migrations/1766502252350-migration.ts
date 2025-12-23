import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766502252350 implements MigrationInterface {
  name = 'Migration1766502252350';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" ADD "icon_url" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" ADD "icon_url" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" DROP COLUMN "icon_url"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" DROP COLUMN "icon_url"`,
    );
  }
}
