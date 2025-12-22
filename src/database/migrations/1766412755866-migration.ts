import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766412755866 implements MigrationInterface {
    name = 'Migration1766412755866'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."ib_airport_transfer_fee_type" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "description" character varying, "description_ar" character varying, CONSTRAINT "PK_4ce60dd99ca65e5231078f66a10" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."ib_airport_transfer_fee" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "airport_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "UQ_058583470e1eb7f4460d5358a24" UNIQUE ("type_id", "airport_id", "institute_branch_id"), CONSTRAINT "PK_032a1d6cd4704b2726f6270ddd6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "FK_4ce60dd99ca65e5231078f66a10" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "FK_81ccffeea0a4e7510246fd9a3ce" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "FK_53ee887cd9ce93325e24cd6058d" FOREIGN KEY ("airport_id") REFERENCES "utopia_platform"."airport"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "FK_5aa7d60c74e98881a679bceb31f" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "FK_5aa7d60c74e98881a679bceb31f"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "FK_53ee887cd9ce93325e24cd6058d"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "FK_81ccffeea0a4e7510246fd9a3ce"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "FK_4ce60dd99ca65e5231078f66a10"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."ib_airport_transfer_fee"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."ib_airport_transfer_fee_type"`);
    }

}
