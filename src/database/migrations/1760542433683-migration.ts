import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760542433683 implements MigrationInterface {
  name = 'Migration1760542433683';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."countries" ADD "name_ar" character varying(100) NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."countries" DROP COLUMN "name_ar"`,
    );
  }
}
