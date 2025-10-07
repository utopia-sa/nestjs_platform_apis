import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1758716595678 implements MigrationInterface {
  name = 'Migration1758716595678';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`truncate "utopia_platform".cities`);
    // await queryRunner.query(`truncate "utopia_platform".cities`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP CONSTRAINT "FK_31e54626586216f86ad960d82f4"`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."institute_branches" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "website" character varying, "phones" text array NOT NULL, "country_id" uuid, "city_id" uuid, "institute_id" uuid, CONSTRAINT "PK_62a3c3afaf23a7dcb6bb530310b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "city"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "phone"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "country_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "uni_phones" text array NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_3885f53bbb037f43fea6d5b5896" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_d37414f6506d7607fd47d78c05c" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_014009c868b257518040db7f2d4" FOREIGN KEY ("institute_id") REFERENCES "utopia_platform"."institutes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_014009c868b257518040db7f2d4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_d37414f6506d7607fd47d78c05c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_3885f53bbb037f43fea6d5b5896"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "uni_phones"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "country_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "phone" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "city" character varying NOT NULL`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."institute_branches"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD CONSTRAINT "FK_31e54626586216f86ad960d82f4" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
