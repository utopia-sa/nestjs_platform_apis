import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765380041541 implements MigrationInterface {
  name = 'Migration1765380041541';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" RENAME COLUMN "uni_phones" TO "uni_phone"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "uni_phone"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "uni_phone" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "uni_phone"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "uni_phone" text array NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" RENAME COLUMN "uni_phone" TO "uni_phones"`,
    );
  }
}
