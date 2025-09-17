import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1758094713892 implements MigrationInterface {
  name = 'Migration1758094713892';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."services" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, "category_id" uuid NOT NULL, "owner_id" uuid, CONSTRAINT "UQ_019d74f7abcdcb5a0113010cb03" UNIQUE ("name"), CONSTRAINT "UQ_8d3545d71dcfe330f274441d09b" UNIQUE ("name_ar"), CONSTRAINT "PK_ba2d347a3168a296416c6c5ccb2" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."category" ADD "name_ar" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."category" ADD "description_ar" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."services" ADD CONSTRAINT "FK_1f8d1173481678a035b4a81a4ec" FOREIGN KEY ("category_id") REFERENCES "utopia_platform"."category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."services" ADD CONSTRAINT "FK_51d4a7f07c0dd4df864fb442ab7" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."services" DROP CONSTRAINT "FK_51d4a7f07c0dd4df864fb442ab7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."services" DROP CONSTRAINT "FK_1f8d1173481678a035b4a81a4ec"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."category" DROP COLUMN "description_ar"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."category" DROP COLUMN "name_ar"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."services"`);
  }
}
