import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1764772248804 implements MigrationInterface {
  name = 'Migration1764772248804';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "is_verified"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "expires_at"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" ADD "expires_at" TIMESTAMP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" ADD "is_verified" boolean NOT NULL DEFAULT false`,
    );
  }
}
