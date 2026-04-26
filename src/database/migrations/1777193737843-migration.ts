import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1777193737843 implements MigrationInterface {
  name = 'Migration1777193737843';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `truncate "utopia_platform"."quotations" restart identity cascade`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "status"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."quotations_status_enum" AS ENUM('quotation', 'booked', 'cancelled')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."quotations" ADD "status" "utopia_platform"."quotations_status_enum" NOT NULL DEFAULT 'quotation'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "status"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."quotations_status_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."quotations" ADD "status" character varying NOT NULL DEFAULT 'quotation'`,
    );
  }
}
