import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768389374952 implements MigrationInterface {
  name = 'Migration1768389374952';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `TRUNCATE TABLE "utopia_platform"."assets" RESTART IDENTITY CASCADE;`,
    );

    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "sortable_key" character varying(255) NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "sortable_key"`,
    );
  }
}
