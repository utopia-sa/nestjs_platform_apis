import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760356146741 implements MigrationInterface {
  name = 'Migration1760356146741';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."countries" ADD "is_allowed" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."countries" DROP COLUMN "is_allowed"`,
    );
  }
}
