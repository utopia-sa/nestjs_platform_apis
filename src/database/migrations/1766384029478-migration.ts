import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766384029478 implements MigrationInterface {
  name = 'Migration1766384029478';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_room_types" ADD "sort_number" integer NOT NULL DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_bathroom_types" ADD "sort_number" integer NOT NULL DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_diet_types" ADD "sort_number" integer NOT NULL DEFAULT '1'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_diet_types" DROP COLUMN "sort_number"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_bathroom_types" DROP COLUMN "sort_number"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_room_types" DROP COLUMN "sort_number"`,
    );
  }
}
