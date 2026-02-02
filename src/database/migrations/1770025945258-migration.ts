import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1770025945258 implements MigrationInterface {
  name = 'Migration1770025945258';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" ADD "sortable_key" character varying(255)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" DROP COLUMN "sortable_key"`,
    );
  }
}
