import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1761742693448 implements MigrationInterface {
  name = 'Migration1761742693448';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP COLUMN "avatar_url"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP COLUMN "first_name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP COLUMN "last_name"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD "last_name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD "first_name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD "avatar_url" character varying NOT NULL`,
    );
  }
}
