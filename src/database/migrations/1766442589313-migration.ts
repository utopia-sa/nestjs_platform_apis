import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766442589313 implements MigrationInterface {
    name = 'Migration1766442589313'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."ib_travel_insurance_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "from_weeks" integer NOT NULL, "to_weeks" integer NOT NULL, "amount" numeric(10,2) NOT NULL, "currency_id" uuid NOT NULL, "travel_insurance_id" uuid NOT NULL, CONSTRAINT "PK_99b28a317a574f0d3da7a10359e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."ib_travel_insurance" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_584423bb75e05f9656ae1dbeea0" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."ib_discount" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "percentage" integer NOT NULL, "start_date" TIMESTAMP NOT NULL, "end_date" TIMESTAMP NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_14fdb4c90d21874711212374b20" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" ADD CONSTRAINT "FK_37247650fed08da43486c7fab77" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" ADD CONSTRAINT "FK_447991521e0f9cea125cf42baa5" FOREIGN KEY ("travel_insurance_id") REFERENCES "utopia_platform"."ib_travel_insurance"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_discount" ADD CONSTRAINT "FK_915876d9835ae5eb82c8394852e" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_discount" DROP CONSTRAINT "FK_915876d9835ae5eb82c8394852e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" DROP CONSTRAINT "FK_447991521e0f9cea125cf42baa5"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" DROP CONSTRAINT "FK_37247650fed08da43486c7fab77"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."ib_discount"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."ib_travel_insurance"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."ib_travel_insurance_fees"`);
    }

}
