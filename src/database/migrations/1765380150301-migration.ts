import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765380150301 implements MigrationInterface {
  name = 'Migration1765380150301';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `update utopia_platform.institutes set uni_phone='+201154737389';`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ALTER COLUMN "uni_phone" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ALTER COLUMN "uni_phone" DROP NOT NULL`,
    );
  }
}
