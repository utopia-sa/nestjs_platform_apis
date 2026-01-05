import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767623049149 implements MigrationInterface {
  name = 'Migration1767623049149';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP CONSTRAINT "UQ_a964f46a0e47760b951a468a8dc"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_INSTITUTE_NAME" ON "utopia_platform"."institutes" ("name") WHERE "deleted_date" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_INSTITUTE_NAME"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD CONSTRAINT "UQ_a964f46a0e47760b951a468a8dc" UNIQUE ("name")`,
    );
  }
}
