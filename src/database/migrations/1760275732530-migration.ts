import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760275732530 implements MigrationInterface {
  name = 'Migration1760275732530';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" RENAME COLUMN "admission_type" TO "admission_type_id"`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."admissions_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, CONSTRAINT "PK_50bd8445ca2bd29bf41c258e736" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP COLUMN "admission_type_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD "admission_type_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD CONSTRAINT "FK_624de10ef2a0ee955273148d3e1" FOREIGN KEY ("admission_type_id") REFERENCES "utopia_platform"."admissions_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP CONSTRAINT "FK_624de10ef2a0ee955273148d3e1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP COLUMN "admission_type_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD "admission_type_id" character varying NOT NULL`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."admissions_types"`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" RENAME COLUMN "admission_type_id" TO "admission_type"`,
    );
  }
}
