import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765721779285 implements MigrationInterface {
  name = 'Migration1765721779285';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."course_duration_price" ("id" SERIAL NOT NULL, "price" numeric(10,2) NOT NULL, "course_id" uuid, "duration_id" uuid, "currency_id" uuid, CONSTRAINT "PK_9c25a9b33386498a285d01a0155" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."course_extra_prices" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "title" character varying NOT NULL, "title_ar" character varying NOT NULL, "amount" integer NOT NULL, "currency_id" uuid, "course_id" uuid, CONSTRAINT "PK_bcd0ddb3d7a68807f4193f96702" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."courses" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, "price" integer, "accommodation_fee" integer, "visibility" boolean NOT NULL DEFAULT true, "img_url" character varying, "currency_id" uuid, "institute_branch_id" uuid, "service_id" uuid, "owner_id" uuid, CONSTRAINT "PK_3f70a487cc718ad8eda4e6d58c9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_duration_price" ADD CONSTRAINT "FK_eea50a49fc644e50af5ef317758" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_duration_price" ADD CONSTRAINT "FK_b02e8a1fd732fcef20d5ed84673" FOREIGN KEY ("duration_id") REFERENCES "utopia_platform"."durations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_duration_price" ADD CONSTRAINT "FK_fa3ac79ff13c55b2211d17484af" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_extra_prices" ADD CONSTRAINT "FK_8a67a506143c5bc04d7c52a23cb" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_extra_prices" ADD CONSTRAINT "FK_0b8df6dab197c8d27e97302ea34" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_9ed5d7a4d6dae5dd784f3df576b" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_b43b964f1d0b32a869050f339c3" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_358e59d28eeb36fe86e732eec4d" FOREIGN KEY ("service_id") REFERENCES "utopia_platform"."services"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_8e2bcdb457d982b1dc39e5e0edb" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_8e2bcdb457d982b1dc39e5e0edb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_358e59d28eeb36fe86e732eec4d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_b43b964f1d0b32a869050f339c3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_9ed5d7a4d6dae5dd784f3df576b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_extra_prices" DROP CONSTRAINT "FK_0b8df6dab197c8d27e97302ea34"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_extra_prices" DROP CONSTRAINT "FK_8a67a506143c5bc04d7c52a23cb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_duration_price" DROP CONSTRAINT "FK_fa3ac79ff13c55b2211d17484af"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_duration_price" DROP CONSTRAINT "FK_b02e8a1fd732fcef20d5ed84673"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_duration_price" DROP CONSTRAINT "FK_eea50a49fc644e50af5ef317758"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."courses"`);
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."course_extra_prices"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."course_duration_price"`,
    );
  }
}
