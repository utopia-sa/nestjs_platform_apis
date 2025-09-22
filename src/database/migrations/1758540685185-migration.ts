import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1758540685185 implements MigrationInterface {
  name = 'Migration1758540685185';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."countries" ADD "name_lower_case" character varying(100) NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."countries" DROP COLUMN "name_lower_case"`,
    );
  }
}
