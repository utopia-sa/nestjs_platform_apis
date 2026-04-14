import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1776158035502 implements MigrationInterface {
  name = 'Migration1776158035502';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profile_history" RENAME COLUMN "action" TO "status"`,
    );
    // await queryRunner.query(`ALTER TYPE "utopia_platform"."profile_status_enum" RENAME TO "profile_status_enum"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "utopia_platform"."profile_status_enum" RENAME TO "profile_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."business_profile_history" RENAME COLUMN "status" TO "action"`,
    );
  }
}
