import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765810927751 implements MigrationInterface {
  name = 'Migration1765810927751';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_358e59d28eeb36fe86e732eec4d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "start_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "end_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "is_calc_per_week"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP COLUMN "service_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "name_ar" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "from_weeks" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "to_weeks" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD "hours_per_week" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD "lessons_per_week" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD "stating_date" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD "ending_date" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD "minimum_age" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD "sub_category_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" ALTER COLUMN "visibility" SET DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "amount" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_2b137ebe387f745917904944816" FOREIGN KEY ("sub_category_id") REFERENCES "utopia_platform"."sub_categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_2b137ebe387f745917904944816"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "amount" numeric(10,2) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" ALTER COLUMN "visibility" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP COLUMN "sub_category_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP COLUMN "minimum_age"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP COLUMN "ending_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP COLUMN "stating_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP COLUMN "lessons_per_week"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP COLUMN "hours_per_week"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "to_weeks"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "from_weeks"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "name_ar"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP COLUMN "name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD "service_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "is_calc_per_week" boolean NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "end_date" date NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD "start_date" date NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_358e59d28eeb36fe86e732eec4d" FOREIGN KEY ("service_id") REFERENCES "utopia_platform"."sub_categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
