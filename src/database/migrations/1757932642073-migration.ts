import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1757932642073 implements MigrationInterface {
  name = 'Migration1757932642073';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD CONSTRAINT "UQ_a964f46a0e47760b951a468a8dc" UNIQUE ("name")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP CONSTRAINT "UQ_a964f46a0e47760b951a468a8dc"`,
    );
  }
}
