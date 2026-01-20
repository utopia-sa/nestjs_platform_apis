import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768905396563 implements MigrationInterface {
  name = 'Migration1768905396563';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "client_full_name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "client_email" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "client_phone" character varying NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "client_phone"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "client_email"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "client_full_name"`,
    );
  }
}
