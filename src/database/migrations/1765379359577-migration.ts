import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765379359577 implements MigrationInterface {
  name = 'Migration1765379359577';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_6a20644518c40611003f8e2dde7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_3885f53bbb037f43fea6d5b5896"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "country_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "state_id"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD "state_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD "country_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_3885f53bbb037f43fea6d5b5896" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_6a20644518c40611003f8e2dde7" FOREIGN KEY ("state_id") REFERENCES "utopia_platform"."states"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
