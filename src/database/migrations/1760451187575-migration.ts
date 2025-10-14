import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760451187575 implements MigrationInterface {
  name = 'Migration1760451187575';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "discount_percentage" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "discount_amount" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "discount_amount" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "discount_percentage" SET NOT NULL`,
    );
  }
}
