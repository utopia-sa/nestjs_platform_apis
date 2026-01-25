import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1769333377486 implements MigrationInterface {
  name = 'Migration1769333377486';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`truncate "utopia_platform"."orders" cascade ;`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "order_number" SERIAL NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "UQ_75eba1c6b1a66b09f2a97e6927b" UNIQUE ("order_number")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "UQ_75eba1c6b1a66b09f2a97e6927b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "order_number"`,
    );
  }
}
