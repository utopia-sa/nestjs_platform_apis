import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1758019356736 implements MigrationInterface {
  name = 'Migration1758019356736';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."category" DROP CONSTRAINT "UQ_23c05c292c439d77b0de816b500"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_CATEGORY_NAME" ON "utopia_platform"."category" ("name") WHERE "deleted_date" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_CATEGORY_NAME"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."category" ADD CONSTRAINT "UQ_23c05c292c439d77b0de816b500" UNIQUE ("name")`,
    );
  }
}
