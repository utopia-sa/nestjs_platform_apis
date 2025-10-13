import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760262699318 implements MigrationInterface {
  name = 'Migration1760262699318';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD "nationality_iso" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD "admission_type" character varying NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP COLUMN "admission_type"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP COLUMN "nationality_iso"`,
    );
  }
}
