import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1759746611703 implements MigrationInterface {
  name = 'Migration1759746611703';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_d37414f6506d7607fd47d78c05c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_d37414f6506d7607fd47d78c05c" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_d37414f6506d7607fd47d78c05c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_d37414f6506d7607fd47d78c05c" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."states"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
