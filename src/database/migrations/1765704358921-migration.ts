import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765704358921 implements MigrationInterface {
    name = 'Migration1765704358921'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."accommodation_fee_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, CONSTRAINT "PK_c03f158569672c0aa3ee367076b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."accommodation_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "start_date" date NOT NULL, "end_date" date NOT NULL, "is_calc_per_week" boolean NOT NULL, "fee_type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "accommodation_id" uuid NOT NULL, CONSTRAINT "PK_2128d51586e5b2c8d93c7cd8070" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_c57177b80fac6986fe199dd05db" FOREIGN KEY ("fee_type_id") REFERENCES "utopia_platform"."accommodation_fee_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_f9d8938f5a91daa44408e9501f7" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_f9d8938f5a91daa44408e9501f7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_c57177b80fac6986fe199dd05db"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."accommodation_fees"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."accommodation_fee_types"`);
    }

}
