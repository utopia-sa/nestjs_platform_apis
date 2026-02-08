import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1770544729848 implements MigrationInterface {
  name = 'Migration1770544729848';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP CONSTRAINT "UQ_96c8b8d3f92f4ebfdefd2294709"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD CONSTRAINT "UQ_96c8b8d3f92f4ebfdefd2294709" UNIQUE ("institute_branch_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
