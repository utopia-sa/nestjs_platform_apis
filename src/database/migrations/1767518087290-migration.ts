import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767518087290 implements MigrationInterface {
  name = 'Migration1767518087290';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_PACKAGE"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_PACKAGE" ON "utopia_platform"."packages" ("accommodation_id", "course_id") WHERE (deleted_date IS NULL)`,
    );
  }
}
