import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768141199610 implements MigrationInterface {
  name = 'Migration1768141199610';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" DROP CONSTRAINT "FK_fdb999be9edbfef87debb3c102d"`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_Sessional_Type" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "PK_e0c0194cc4ff15323c028a541d0" PRIMARY KEY ("id"))`,
    );

    await queryRunner.query(
      `DROP INDEX IF EXISTS "utopia_platform"."IDX_UNIQUE_SESSIONAL_TYPE"`,
    );

    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_SESSIONAL_TYPE" ON "utopia_platform"."ib_Sessional_Type" ("name") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD "course_fee_amount" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD "duration_number_of_weeks" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD "accommodation_fee_amount" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD "travel_insurance_fee_amount" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD "airport_fee_amount" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD "course_fee_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD "duration_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" ADD CONSTRAINT "FK_fdb999be9edbfef87debb3c102d" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_Sessional_Type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_0738ff05b786f942e6d5ffd8e6e" FOREIGN KEY ("course_fee_id") REFERENCES "utopia_platform"."course_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_09dfd3323309f06a4d24c76cf16" FOREIGN KEY ("duration_id") REFERENCES "utopia_platform"."package_duration"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_09dfd3323309f06a4d24c76cf16"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_0738ff05b786f942e6d5ffd8e6e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" DROP CONSTRAINT "FK_fdb999be9edbfef87debb3c102d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP COLUMN "duration_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP COLUMN "course_fee_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP COLUMN "airport_fee_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP COLUMN "travel_insurance_fee_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP COLUMN "accommodation_fee_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP COLUMN "duration_number_of_weeks"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP COLUMN "course_fee_amount"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_SESSIONAL_TYPE"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."ib_Sessional_Type"`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" ADD CONSTRAINT "FK_fdb999be9edbfef87debb3c102d" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_Sessional_Type_Entity"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
