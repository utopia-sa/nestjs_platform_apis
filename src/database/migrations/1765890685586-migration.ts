import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765890685586 implements MigrationInterface {
  name = 'Migration1765890685586';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_d37414f6506d7607fd47d78c05c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ALTER COLUMN "city_id" SET NOT NULL`,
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
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_1de2dc91af727ab414deb331b8b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ALTER COLUMN "city_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_d37414f6506d7607fd47d78c05c" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "title_ar" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "title" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "branch_id"`,
    );
  }
}
