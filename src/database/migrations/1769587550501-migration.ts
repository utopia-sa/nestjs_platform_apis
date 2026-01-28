import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769587550501 implements MigrationInterface {
    name = 'Migration1769587550501'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "converted_course_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "converted_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "converted_airport_fee_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "converted_travel_insurance_fee_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "converted_sessional_fee_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "converted_one_time_fees_total_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "from_currency_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "to_currency_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_4a631400462c298bf80846d34ac" FOREIGN KEY ("from_currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_96bff66ca4247437b21de8b737e" FOREIGN KEY ("to_currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_96bff66ca4247437b21de8b737e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_4a631400462c298bf80846d34ac"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "to_currency_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "from_currency_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "converted_one_time_fees_total_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "converted_sessional_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "converted_travel_insurance_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "converted_airport_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "converted_accommodation_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "converted_course_fee_amount"`);
    }

}
