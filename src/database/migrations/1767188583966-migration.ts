import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767188583966 implements MigrationInterface {
  name = 'Migration1767188583966';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "utopia_platform"."unique_type_institute_branch_active";`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "unique_type_institute_branch_active" ON "utopia_platform"."ib_sessional_fee" ("type_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "utopia_platform"."unique_type_institute_branch_active";`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "unique_type_institute_branch_active" ON "utopia_platform"."ib_sessional_fee" ("type_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
  }
}
