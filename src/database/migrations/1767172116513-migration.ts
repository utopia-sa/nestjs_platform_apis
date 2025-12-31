import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767172116513 implements MigrationInterface {
  name = 'Migration1767172116513';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "UQ_163900bec3ddbe65708d4e02aee"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "unique_type_institute_branch_active" ON "utopia_platform"."ib_sessional_fee_Entity" ("type_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."unique_type_institute_branch_active"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "UQ_163900bec3ddbe65708d4e02aee" UNIQUE ("deleted_date", "institute_branch_id", "type_id")`,
    );
  }
}
