import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1770290160563 implements MigrationInterface {
  name = 'Migration1770290160563';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // await queryRunner.query(
    //   `ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "order_number" DROP DEFAULT`,
    // );
    // await queryRunner.query(
    //   `DROP SEQUENCE "utopia_platform"."orders_order_number_seq"`,
    // );

    await queryRunner.query(`
      ALTER SEQUENCE "utopia_platform"."orders_order_number_seq"
      RESTART WITH 261000
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE SEQUENCE IF NOT EXISTS "utopia_platform"."orders_order_number_seq" OWNED BY "utopia_platform"."orders"."order_number"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "order_number" SET DEFAULT nextval('"utopia_platform"."orders_order_number_seq"')`,
    );
  }
}
