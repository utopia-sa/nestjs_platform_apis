import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768317886980 implements MigrationInterface {
  name = 'Migration1768317886980';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_ffbe0e03694ad499a1bd4cd78d5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "package_builder_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "course_fee_amount" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "duration_number_of_weeks" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "accommodation_fee_amount" integer NOT NULL DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "airport_fee_amount" integer NOT NULL DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "travel_insurance_fee_amount" integer NOT NULL DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "sessional_fee_amount" integer NOT NULL DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "one_time_fees_total_amount" integer NOT NULL DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "course_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "course_fee_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "accommodation_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "airport_fee_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "travel_insurance_fee_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "sessional_fee_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_8f64e2f0728bad0f6c6aa6413b2" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_389c7e4bb1fe55e609cf729b7e7" FOREIGN KEY ("course_fee_id") REFERENCES "utopia_platform"."course_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_e529a584f1033b86551c6d844e8" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_a0b828e9b303449a01434fe0283" FOREIGN KEY ("airport_fee_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_c1b21fd51a7f4b13dde9f3c6f7e" FOREIGN KEY ("sessional_fee_id") REFERENCES "utopia_platform"."ib_sessional_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_c1b21fd51a7f4b13dde9f3c6f7e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_a0b828e9b303449a01434fe0283"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_e529a584f1033b86551c6d844e8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_389c7e4bb1fe55e609cf729b7e7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_8f64e2f0728bad0f6c6aa6413b2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "sessional_fee_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "travel_insurance_fee_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "airport_fee_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "accommodation_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "course_fee_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "course_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "one_time_fees_total_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "sessional_fee_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "travel_insurance_fee_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "airport_fee_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "accommodation_fee_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "duration_number_of_weeks"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "course_fee_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "package_builder_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_ffbe0e03694ad499a1bd4cd78d5" FOREIGN KEY ("package_builder_id") REFERENCES "utopia_platform"."package_builders"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
