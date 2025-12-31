import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767171773756 implements MigrationInterface {
  name = 'Migration1767171773756';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "UQ_5e06f6327e98d5c1013a0367fab"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "UQ_163900bec3ddbe65708d4e02aee" UNIQUE ("type_id", "institute_branch_id", "deleted_date")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "UQ_163900bec3ddbe65708d4e02aee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "UQ_5e06f6327e98d5c1013a0367fab" UNIQUE ("institute_branch_id", "type_id")`,
    );
  }
}
