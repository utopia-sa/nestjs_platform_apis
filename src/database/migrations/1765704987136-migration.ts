import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765704987136 implements MigrationInterface {
  name = 'Migration1765704987136';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "price_per_week"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD "price_per_week" integer NOT NULL`,
    );
  }
}
