import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765357063843 implements MigrationInterface {
  name = 'Migration1765357063843';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_diet_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "PK_591594421d9c4bdcf433983b975" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD "under_age_supplement" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD "minimum_age" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ALTER COLUMN "price_per_week" DROP DEFAULT`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ALTER COLUMN "price_per_week" SET DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "minimum_age"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "under_age_supplement"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_diet_types"`,
    );
  }
}
