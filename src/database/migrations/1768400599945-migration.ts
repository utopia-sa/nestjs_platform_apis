import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768400599945 implements MigrationInterface {
  name = 'Migration1768400599945';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "age" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" ADD "starting_date" date NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "starting_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."orders" DROP COLUMN "age"`,
    );
  }
}
