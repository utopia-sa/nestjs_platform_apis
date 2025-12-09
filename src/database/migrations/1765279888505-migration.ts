import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765279888505 implements MigrationInterface {
  name = 'Migration1765279888505';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_bathroom_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "PK_885376fc953da0e9e0244e6b295" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_room_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "PK_79333880b5fb236dd36bf4175a8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "PK_9b09f2b9ad0f54187bf128002f1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" text, "description_ar" text, "price_per_week" integer NOT NULL DEFAULT '0', "currency_id" uuid NOT NULL, "accommodation_type_id" uuid NOT NULL, "room_type_id" uuid NOT NULL, "bathroom_type_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_a422a200297f93cd5ac87d049e8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_bdfe3b7ddfcceea8224a229f5e0" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_30bd119445900ba68712dd5ed06" FOREIGN KEY ("accommodation_type_id") REFERENCES "utopia_platform"."accommodation_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_1fcd5b2667665d9cd50dd28b1e0" FOREIGN KEY ("room_type_id") REFERENCES "utopia_platform"."accommodation_room_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_f22fdd30eaa14d090bcaa9f9217" FOREIGN KEY ("bathroom_type_id") REFERENCES "utopia_platform"."accommodation_bathroom_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_a2a96f070450cb62e0ea2016427" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_a2a96f070450cb62e0ea2016427"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_f22fdd30eaa14d090bcaa9f9217"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_1fcd5b2667665d9cd50dd28b1e0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_30bd119445900ba68712dd5ed06"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_bdfe3b7ddfcceea8224a229f5e0"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."accommodations"`);
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_types"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_room_types"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_bathroom_types"`,
    );
  }
}
