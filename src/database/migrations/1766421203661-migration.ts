import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766421203661 implements MigrationInterface {
  name = 'Migration1766421203661';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_one_time_fee_type" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "description" character varying, "description_ar" character varying, CONSTRAINT "UQ_6bcdf13ac854b83be510830708a" UNIQUE ("name"), CONSTRAINT "PK_5623e092b25da1eae8fdd233100" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_one_time_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_509086ab3b2c460de831387f6c3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" ADD CONSTRAINT "FK_fc3e0c10b56f76bdb0fda9251fb" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_one_time_fee_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" ADD CONSTRAINT "FK_5d22bc149bf96980ccc51a1c0f5" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" ADD CONSTRAINT "FK_6c8e3c3025fd2a4a33eac4dbfc3" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" DROP CONSTRAINT "FK_6c8e3c3025fd2a4a33eac4dbfc3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" DROP CONSTRAINT "FK_5d22bc149bf96980ccc51a1c0f5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" DROP CONSTRAINT "FK_fc3e0c10b56f76bdb0fda9251fb"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."ib_one_time_fees"`);
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."ib_one_time_fee_type"`,
    );
  }
}
