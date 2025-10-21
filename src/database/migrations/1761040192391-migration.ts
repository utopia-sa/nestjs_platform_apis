import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1761040192391 implements MigrationInterface {
  name = 'Migration1761040192391';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD "review_ar" character varying NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP COLUMN "review_ar"`,
    );
  }
}
