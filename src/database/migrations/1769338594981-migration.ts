import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1769338594981 implements MigrationInterface {
  name = 'Migration1769338594981';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `truncate "utopia_platform"."consultation" cascade;`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation" ADD "request_number" SERIAL NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation" ADD CONSTRAINT "UQ_ba277a6bf8399e78518ad966506" UNIQUE ("request_number")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation" DROP CONSTRAINT "UQ_ba277a6bf8399e78518ad966506"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation" DROP COLUMN "request_number"`,
    );
  }
}
