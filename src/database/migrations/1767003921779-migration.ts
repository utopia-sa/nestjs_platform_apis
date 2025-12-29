import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767003921779 implements MigrationInterface {
  name = 'Migration1767003921779';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "travel_insurance_fee_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "airport_fee_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ALTER COLUMN "visibility" SET DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_c74a873f700cfd395dea60c6b13"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "accommodation_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe" UNIQUE ("course_id", "accommodation_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_c74a873f700cfd395dea60c6b13" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_494173b2155a462499cce9602a2" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_84f050e0f9b1fb369e5f4d8735f" FOREIGN KEY ("airport_fee_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_84f050e0f9b1fb369e5f4d8735f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_494173b2155a462499cce9602a2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_c74a873f700cfd395dea60c6b13"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "accommodation_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe" UNIQUE ("course_id", "accommodation_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_c74a873f700cfd395dea60c6b13" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ALTER COLUMN "visibility" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "airport_fee_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "travel_insurance_fee_id"`,
    );
  }
}
