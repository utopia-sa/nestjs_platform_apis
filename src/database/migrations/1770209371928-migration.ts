import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1770209371928 implements MigrationInterface {
  name = 'Migration1770209371928';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `Truncate "utopia_platform"."currency_exchange_rates" CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."currency_exchange_rates" DROP CONSTRAINT "UQ_f0b10b62da4cf088fc67444dbd5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."currency_exchange_rates" ADD "margin_rate" numeric(10,6) NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."currency_exchange_rates" DROP COLUMN "margin_rate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."currency_exchange_rates" ADD CONSTRAINT "UQ_f0b10b62da4cf088fc67444dbd5" UNIQUE ("from_currency_id", "to_currency_id")`,
    );
  }
}
