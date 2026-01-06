import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767706266438 implements MigrationInterface {
  name = 'Migration1767706266438';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branch_images" ADD "asset_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branch_images" ADD CONSTRAINT "FK_366ad6b070d277af98a3368e329" FOREIGN KEY ("asset_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branch_images" DROP CONSTRAINT "FK_366ad6b070d277af98a3368e329"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branch_images" DROP COLUMN "asset_id"`,
    );
  }
}
