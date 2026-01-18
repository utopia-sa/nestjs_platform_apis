import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768725463983 implements MigrationInterface {
  name = 'Migration1768725463983';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55"`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."orders_sessional_fees_ib_sessional_fee" ("orders_id" uuid NOT NULL, "ib_sessional_fee_id" uuid NOT NULL, CONSTRAINT "PK_469981d061b300d76e2382f4700" PRIMARY KEY ("orders_id", "ib_sessional_fee_id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_eb584209bf1efaf847b2321276" ON "utopia_platform"."orders_sessional_fees_ib_sessional_fee" ("orders_id") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_3c149e11f9d2aa0e2a2f7f5667" ON "utopia_platform"."orders_sessional_fees_ib_sessional_fee" ("ib_sessional_fee_id") `,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."orders_one_time_fees_ib_one_time_fees" ("orders_id" uuid NOT NULL, "ib_one_time_fees_id" uuid NOT NULL, CONSTRAINT "PK_74227385e329c0d5b37de52aa46" PRIMARY KEY ("orders_id", "ib_one_time_fees_id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_382e297d32f12779f543c7784f" ON "utopia_platform"."orders_one_time_fees_ib_one_time_fees" ("orders_id") `,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_c05f3c6f275e979b613755ed75" ON "utopia_platform"."orders_one_time_fees_ib_one_time_fees" ("ib_one_time_fees_id") `,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders_sessional_fees_ib_sessional_fee" ADD CONSTRAINT "FK_eb584209bf1efaf847b2321276d" FOREIGN KEY ("orders_id") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders_sessional_fees_ib_sessional_fee" ADD CONSTRAINT "FK_3c149e11f9d2aa0e2a2f7f56675" FOREIGN KEY ("ib_sessional_fee_id") REFERENCES "utopia_platform"."ib_sessional_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders_one_time_fees_ib_one_time_fees" ADD CONSTRAINT "FK_382e297d32f12779f543c7784f5" FOREIGN KEY ("orders_id") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders_one_time_fees_ib_one_time_fees" ADD CONSTRAINT "FK_c05f3c6f275e979b613755ed757" FOREIGN KEY ("ib_one_time_fees_id") REFERENCES "utopia_platform"."ib_one_time_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders_one_time_fees_ib_one_time_fees" DROP CONSTRAINT "FK_c05f3c6f275e979b613755ed757"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders_one_time_fees_ib_one_time_fees" DROP CONSTRAINT "FK_382e297d32f12779f543c7784f5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders_sessional_fees_ib_sessional_fee" DROP CONSTRAINT "FK_3c149e11f9d2aa0e2a2f7f56675"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders_sessional_fees_ib_sessional_fee" DROP CONSTRAINT "FK_eb584209bf1efaf847b2321276d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_c05f3c6f275e979b613755ed75"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_382e297d32f12779f543c7784f"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."orders_one_time_fees_ib_one_time_fees"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_3c149e11f9d2aa0e2a2f7f5667"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_eb584209bf1efaf847b2321276"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."orders_sessional_fees_ib_sessional_fee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
