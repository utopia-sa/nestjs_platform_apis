import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765716790184 implements MigrationInterface {
  name = 'Migration1765716790184';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD "emails" text array`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "emails"`,
    );
  }
}
