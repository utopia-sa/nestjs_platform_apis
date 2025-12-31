import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767190729055 implements MigrationInterface {
  name = 'Migration1767190729055';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "UQ_058583470e1eb7f4460d5358a24"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_AIRPORT_FEE" ON "utopia_platform"."ib_airport_transfer_fee" ("type_id", "airport_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_AIRPORT_FEE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "UQ_058583470e1eb7f4460d5358a24" UNIQUE ("type_id", "airport_id", "institute_branch_id")`,
    );
  }
}
