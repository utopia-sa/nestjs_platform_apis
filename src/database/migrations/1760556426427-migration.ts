import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760556426427 implements MigrationInterface {
  name = 'Migration1760556426427';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."states" ADD "name_ar" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD "name_ar" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP COLUMN "name_ar"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."states" DROP COLUMN "name_ar"`,
    );
  }
}
