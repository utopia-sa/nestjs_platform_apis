import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1759754812825 implements MigrationInterface {
  name = 'Migration1759754812825';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "name" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "name" DROP NOT NULL`,
    );
  }
}
