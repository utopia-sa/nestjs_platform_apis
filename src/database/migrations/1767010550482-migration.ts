import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767010550482 implements MigrationInterface {
  name = 'Migration1767010550482';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" ADD "visibility" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" DROP COLUMN "visibility"`,
    );
  }
}
