import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760970970691 implements MigrationInterface {
  name = 'Migration1760970970691';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP CONSTRAINT "FK_624de10ef2a0ee955273148d3e1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP COLUMN "admission_type_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP COLUMN "nationality_iso"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD "nationality_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD "admission_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD CONSTRAINT "FK_0febe29bfe0d79fd617d29afa46" FOREIGN KEY ("nationality_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD CONSTRAINT "FK_a052b3679581ee5f8c1f0ca2656" FOREIGN KEY ("admission_id") REFERENCES "utopia_platform"."category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP CONSTRAINT "FK_a052b3679581ee5f8c1f0ca2656"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP CONSTRAINT "FK_0febe29bfe0d79fd617d29afa46"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP COLUMN "admission_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP COLUMN "nationality_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD "nationality_iso" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD "admission_type_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD CONSTRAINT "FK_624de10ef2a0ee955273148d3e1" FOREIGN KEY ("admission_type_id") REFERENCES "utopia_platform"."category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
