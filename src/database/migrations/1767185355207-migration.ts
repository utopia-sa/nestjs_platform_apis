import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767185355207 implements MigrationInterface {
  name = 'Migration1767185355207';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" DROP COLUMN "visibility"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD "visibility" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_TRAVEL_INSURANCE" ON "utopia_platform"."ib_travel_insurance" ("institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_TRAVEL_INSURANCE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP COLUMN "visibility"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" ADD "visibility" boolean NOT NULL DEFAULT true`,
    );
  }
}
