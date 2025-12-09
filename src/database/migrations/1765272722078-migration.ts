import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765272722078 implements MigrationInterface {
  name = 'Migration1765272722078';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE utopia_platform.users SET type = 'Email'::utopia_platform.users_type_enum;`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ALTER COLUMN "type" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ALTER COLUMN "type" DROP NOT NULL`,
    );
  }
}
