import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766420669699 implements MigrationInterface {
  name = 'Migration1766420669699';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."one-time-fee-type" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "UQ_17a64273cfcea21e41e5533ff3d" UNIQUE ("name", "name_ar"), CONSTRAINT "PK_9231248b7c04cb83d4f9efe1c8e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."one-time-fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_09d13364f24d0f540dfd4e397fa" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."one-time-fees" ADD CONSTRAINT "FK_fb1619af4f0600c1dd77c0a4c34" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."one-time-fee-type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."one-time-fees" ADD CONSTRAINT "FK_c0182ac300527d3d919d17fe0bb" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."one-time-fees" ADD CONSTRAINT "FK_1edc8acf85f222a8b140d0576ba" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."one-time-fees" DROP CONSTRAINT "FK_1edc8acf85f222a8b140d0576ba"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."one-time-fees" DROP CONSTRAINT "FK_c0182ac300527d3d919d17fe0bb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."one-time-fees" DROP CONSTRAINT "FK_fb1619af4f0600c1dd77c0a4c34"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."one-time-fees"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."one-time-fee-type"`);
  }
}
