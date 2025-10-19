import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760879778140 implements MigrationInterface {
  name = 'Migration1760879778140';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD "name_ar" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "name_ar" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "name_ar"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "name_ar"`,
    );
  }
}
