import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765973726106 implements MigrationInterface {
    name = 'Migration1765973726106'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_f6de635eab6e0e79553eea02e6d"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_8e2bcdb457d982b1dc39e5e0edb"`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."shared_institute_under_age_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "max_age" integer NOT NULL, "currency_id" uuid, CONSTRAINT "PK_1a3e4db4b795a2dcc443c2485d4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."shared_institute_supplement_fee_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, CONSTRAINT "UQ_30cbc69de09720a6adb8b755bcd" UNIQUE ("name"), CONSTRAINT "UQ_b5a5546b52ee4bc7ea166659029" UNIQUE ("name_ar"), CONSTRAINT "PK_9d49042e3b8cb55c33886740db3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."shared_institute_supplement_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "start_date" date NOT NULL, "end_date" date NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, CONSTRAINT "PK_40106bd0f7bef4ae34a045bec1a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."shared_institute_fixed_fee_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, CONSTRAINT "UQ_647c7c9990ece7439ec01092595" UNIQUE ("name"), CONSTRAINT "UQ_8dc95731a773d6072578a785e0c" UNIQUE ("name_ar"), CONSTRAINT "PK_4b9ff54a7321d72508f14f4ab93" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."shared_institute_fixed_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, CONSTRAINT "PK_a5ff134d75024984b88cf03369a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" DROP COLUMN "owner_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "UQ_f6de635eab6e0e79553eea02e6d"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" DROP COLUMN "under_age_fee_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_under_age_fees" ADD CONSTRAINT "FK_153583cf937e5ace2eba22ce995" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_supplement_fees" ADD CONSTRAINT "FK_43bcc70c40a7b0e1ddf5759b9ca" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."shared_institute_supplement_fee_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_supplement_fees" ADD CONSTRAINT "FK_bb82cf505b864098747ba049e81" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_fixed_fees" ADD CONSTRAINT "FK_eb520e67a5b751e0a4376fcf483" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."shared_institute_fixed_fee_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_fixed_fees" ADD CONSTRAINT "FK_63865fa7e4d556dd0b3859ffe6b" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_fixed_fees" DROP CONSTRAINT "FK_63865fa7e4d556dd0b3859ffe6b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_fixed_fees" DROP CONSTRAINT "FK_eb520e67a5b751e0a4376fcf483"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_supplement_fees" DROP CONSTRAINT "FK_bb82cf505b864098747ba049e81"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_supplement_fees" DROP CONSTRAINT "FK_43bcc70c40a7b0e1ddf5759b9ca"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."shared_institute_under_age_fees" DROP CONSTRAINT "FK_153583cf937e5ace2eba22ce995"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ADD "under_age_fee_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "UQ_f6de635eab6e0e79553eea02e6d" UNIQUE ("under_age_fee_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ADD "owner_id" uuid`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."shared_institute_fixed_fees"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."shared_institute_fixed_fee_types"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."shared_institute_supplement_fees"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."shared_institute_supplement_fee_types"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."shared_institute_under_age_fees"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_8e2bcdb457d982b1dc39e5e0edb" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_f6de635eab6e0e79553eea02e6d" FOREIGN KEY ("under_age_fee_id") REFERENCES "utopia_platform"."course_under_age_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
