import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768736051937 implements MigrationInterface {
  name = 'Migration1768736051937';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration" ADD "name_ar" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration" DROP COLUMN "name_ar"`,
    );
  }
}
