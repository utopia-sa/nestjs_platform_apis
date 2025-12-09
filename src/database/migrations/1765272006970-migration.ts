import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765272006970 implements MigrationInterface {
  name = 'Migration1765272006970';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "type"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."users_type_enum" AS ENUM('Email', 'Phone')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "type" "utopia_platform"."users_type_enum"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "type"`,
    );
    await queryRunner.query(`DROP TYPE "utopia_platform"."users_type_enum"`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "type" character varying`,
    );
  }
}
