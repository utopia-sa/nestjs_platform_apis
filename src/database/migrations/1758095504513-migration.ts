import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1758095504513 implements MigrationInterface {
  name = 'Migration1758095504513';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "country" character varying NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "country"`,
    );
  }
}
