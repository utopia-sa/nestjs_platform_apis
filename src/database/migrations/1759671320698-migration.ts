import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1759671320698 implements MigrationInterface {
  name = 'Migration1759671320698';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_d37414f6506d7607fd47d78c05c"`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."states" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying, "iso_code" character varying NOT NULL, "latitude" character varying NOT NULL, "longitude" character varying NOT NULL, "country_id" uuid, CONSTRAINT "PK_09ab30ca0975c02656483265f4f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP COLUMN "iso_code"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD "state_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD "state_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP COLUMN "name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD "name" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "country_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."states" ADD CONSTRAINT "FK_f3bbd0bc19bb6d8a887add08461" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD CONSTRAINT "FK_1229b56aa12cae674b824fccd13" FOREIGN KEY ("state_id") REFERENCES "utopia_platform"."states"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_6a20644518c40611003f8e2dde7" FOREIGN KEY ("state_id") REFERENCES "utopia_platform"."states"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_d37414f6506d7607fd47d78c05c" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."states"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_d37414f6506d7607fd47d78c05c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_6a20644518c40611003f8e2dde7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP CONSTRAINT "FK_1229b56aa12cae674b824fccd13"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."states" DROP CONSTRAINT "FK_f3bbd0bc19bb6d8a887add08461"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "country_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP COLUMN "name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD "name" character varying(100) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "state_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP COLUMN "state_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD "iso_code" character varying NOT NULL`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."states"`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_d37414f6506d7607fd47d78c05c" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
