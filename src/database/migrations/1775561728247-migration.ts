import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1775561728247 implements MigrationInterface {
  name = 'Migration1775561728247';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `truncate table "utopia_platform"."quotations" cascade;`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."quotations" ADD "reference_number" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."quotations" ADD "pass_code" integer NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "pass_code"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "reference_number"`,
    );
  }
}
