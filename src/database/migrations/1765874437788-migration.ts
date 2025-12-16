import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765874437788 implements MigrationInterface {
  name = 'Migration1765874437788';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."course_supplement_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "start_date" date NOT NULL, "end_date" date NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "course_id" uuid NOT NULL, CONSTRAINT "UQ_b8dba36e11f3676ff222744b003" UNIQUE ("course_id", "type_id"), CONSTRAINT "PK_a482fc70c8b35831d93dc1b0943" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "amount" numeric(10,2) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_under_age_fees" DROP COLUMN "amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_under_age_fees" ADD "amount" numeric(10,2) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_supplement_fees" ADD CONSTRAINT "FK_80cb0acbfd75e11a7671204d23a" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."course_supplement_fee_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_supplement_fees" ADD CONSTRAINT "FK_48ce2ffdf1d65f5368e2f88bffb" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_supplement_fees" ADD CONSTRAINT "FK_4c5ba06b06091fd55ed3f6a255e" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_supplement_fees" DROP CONSTRAINT "FK_4c5ba06b06091fd55ed3f6a255e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_supplement_fees" DROP CONSTRAINT "FK_48ce2ffdf1d65f5368e2f88bffb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_supplement_fees" DROP CONSTRAINT "FK_80cb0acbfd75e11a7671204d23a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_under_age_fees" DROP COLUMN "amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_under_age_fees" ADD "amount" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "amount" integer NOT NULL`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."course_supplement_fees"`,
    );
  }
}
