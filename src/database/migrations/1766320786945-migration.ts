import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766320786945 implements MigrationInterface {
    name = 'Migration1766320786945'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_c57177b80fac6986fe199dd05db"`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."accommodation_deposit_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "currency_id" uuid NOT NULL, CONSTRAINT "PK_4591eef3e75621a85ce9d4c0747" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "start_date"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "end_date"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "is_calc_per_week"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "fee_type_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "name_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "description"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "description_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "from_weeks" date`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "to_weeks" date`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ALTER COLUMN "currency_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_deposit_fees" ADD CONSTRAINT "FK_d83eabd4b10e6384119e772750b" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_deposit_fees" DROP CONSTRAINT "FK_d83eabd4b10e6384119e772750b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ALTER COLUMN "currency_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "to_weeks"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "from_weeks"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD "description_ar" text`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD "description" text`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD "name_ar" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD "name" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "fee_type_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "is_calc_per_week" boolean NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "end_date" date NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "start_date" date NOT NULL`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."accommodation_deposit_fees"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_c57177b80fac6986fe199dd05db" FOREIGN KEY ("fee_type_id") REFERENCES "utopia_platform"."accommodation_fee_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
