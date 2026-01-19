import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768819726271 implements MigrationInterface {
  name = 'Migration1768819726271';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `truncate utopia_platform.ib_travel_insurance cascade ;`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD "travel_insurance_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "UQ_cc382c6f1587b66863085c4c78b" UNIQUE ("travel_insurance_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ALTER COLUMN "institute_branch_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD CONSTRAINT "UQ_96c8b8d3f92f4ebfdefd2294709" UNIQUE ("institute_branch_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_cc382c6f1587b66863085c4c78b" FOREIGN KEY ("travel_insurance_id") REFERENCES "utopia_platform"."ib_travel_insurance"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_cc382c6f1587b66863085c4c78b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP CONSTRAINT "UQ_96c8b8d3f92f4ebfdefd2294709"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ALTER COLUMN "institute_branch_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "UQ_cc382c6f1587b66863085c4c78b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "travel_insurance_id"`,
    );
  }
}
