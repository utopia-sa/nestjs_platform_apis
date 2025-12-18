import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766058873905 implements MigrationInterface {
    name = 'Migration1766058873905'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."institute_branch_one_time_fee_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, CONSTRAINT "UQ_cc98c7fb17ec3836a8ed14ab8fd" UNIQUE ("name"), CONSTRAINT "UQ_381fdd6349cac7231304ea60b23" UNIQUE ("name_ar"), CONSTRAINT "PK_2ad2f992903e6ba138cfedc76b1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."institute_branch_one_time_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_74d309cdcf20488802230438949" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."institute_branch_supplement_fee_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, CONSTRAINT "UQ_0b6ad6dc3d6c249eb039f2dcfd3" UNIQUE ("name"), CONSTRAINT "UQ_02b1b576a6ad44e504fc629dca9" UNIQUE ("name_ar"), CONSTRAINT "PK_0460c49a0eb9394fef5bbd2ab83" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."institute_branch_supplement_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "start_date" date NOT NULL, "end_date" date NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_34ebd5e8d25473207f56a4d0b49" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."institute_branch_under_age_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "max_age" integer NOT NULL, "currency_id" uuid, CONSTRAINT "PK_3097b37422fbb5145360a163c35" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."currencies" ADD "is_enabled" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fees" ADD CONSTRAINT "FK_24f83019d984c939d5c646ac007" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."institute_branch_one_time_fee_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fees" ADD CONSTRAINT "FK_0629e89fa12ef1d3226105422a9" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fees" ADD CONSTRAINT "FK_c6a025ca69f033ea70ba924cb4d" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fees" ADD CONSTRAINT "FK_80e6df0fd1b0eba428ecd513529" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."institute_branch_supplement_fee_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fees" ADD CONSTRAINT "FK_9b558b4269874e9d242322c5954" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fees" ADD CONSTRAINT "FK_e9c16a4d64cf285199e1352e9ab" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_under_age_fees" ADD CONSTRAINT "FK_37aa89b29b2d73aeae32d71cea8" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_under_age_fees" DROP CONSTRAINT "FK_37aa89b29b2d73aeae32d71cea8"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fees" DROP CONSTRAINT "FK_e9c16a4d64cf285199e1352e9ab"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fees" DROP CONSTRAINT "FK_9b558b4269874e9d242322c5954"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fees" DROP CONSTRAINT "FK_80e6df0fd1b0eba428ecd513529"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fees" DROP CONSTRAINT "FK_c6a025ca69f033ea70ba924cb4d"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fees" DROP CONSTRAINT "FK_0629e89fa12ef1d3226105422a9"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fees" DROP CONSTRAINT "FK_24f83019d984c939d5c646ac007"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."currencies" DROP COLUMN "is_enabled"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."institute_branch_under_age_fees"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."institute_branch_supplement_fees"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."institute_branch_supplement_fee_types"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."institute_branch_one_time_fees"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."institute_branch_one_time_fee_types"`);
    }

}
