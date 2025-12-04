import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1764846295253 implements MigrationInterface {
  name = 'Migration1764846295253';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD "is_enable" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP COLUMN "is_enable"`,
    );
  }
}
