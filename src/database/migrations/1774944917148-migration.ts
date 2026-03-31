import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1774944917148 implements MigrationInterface {
  name = 'Migration1774944917148';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD "composite_key" character varying`,
    );

    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS unaccent;`);

    await queryRunner.query(`UPDATE "utopia_platform"."cities" c
                                SET "composite_key" = REPLACE(LOWER(unaccent(cc."name")), ' ', '_') 
                                || '_' || REPLACE(LOWER(unaccent(c."name")), ' ', '_')
                                FROM "utopia_platform"."countries" cc
                                WHERE c."country_id" = cc."id";`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP COLUMN "composite_key"`,
    );
  }
}
