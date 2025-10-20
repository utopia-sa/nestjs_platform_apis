import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760969014159 implements MigrationInterface {
  name = 'Migration1760969014159';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP CONSTRAINT "FK_624de10ef2a0ee955273148d3e1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_014009c868b257518040db7f2d4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ALTER COLUMN "institute_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ALTER COLUMN "admission_type_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_014009c868b257518040db7f2d4" FOREIGN KEY ("institute_id") REFERENCES "utopia_platform"."institutes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD CONSTRAINT "FK_624de10ef2a0ee955273148d3e1" FOREIGN KEY ("admission_type_id") REFERENCES "utopia_platform"."category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP CONSTRAINT "FK_624de10ef2a0ee955273148d3e1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_014009c868b257518040db7f2d4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ALTER COLUMN "admission_type_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ALTER COLUMN "institute_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_014009c868b257518040db7f2d4" FOREIGN KEY ("institute_id") REFERENCES "utopia_platform"."institutes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD CONSTRAINT "FK_624de10ef2a0ee955273148d3e1" FOREIGN KEY ("admission_type_id") REFERENCES "utopia_platform"."admissions_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
