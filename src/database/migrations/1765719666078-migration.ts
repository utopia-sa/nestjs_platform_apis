import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765719666078 implements MigrationInterface {
  name = 'Migration1765719666078';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD "visibility" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "visibility"`,
    );
  }
}
