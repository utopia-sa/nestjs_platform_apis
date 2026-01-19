import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768812832534 implements MigrationInterface {
  name = 'Migration1768812832534';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_ACCOMMODATION"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_ACCOMMODATION" ON "utopia_platform"."accommodations" ("accommodation_type_id", "room_type_id", "bathroom_type_id", "diet_type_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_ACCOMMODATION"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_ACCOMMODATION" ON "utopia_platform"."accommodations" ("accommodation_type_id", "institute_branch_id") WHERE (deleted_date IS NULL)`,
    );
  }
}
