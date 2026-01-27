import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769525687976 implements MigrationInterface {
    name = 'Migration1769525687976'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "course_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "course_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_course_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_course_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "accommodation_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "accommodation_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_accommodation_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_accommodation_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "airport_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "airport_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_airport_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_airport_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "travel_insurance_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "travel_insurance_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_travel_insurance_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_travel_insurance_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "sessional_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "sessional_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_sessional_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_sessional_fee_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "one_time_fees_total_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "one_time_fees_total_amount" numeric(10,2) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_one_time_fees_total_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_one_time_fees_total_amount" numeric(10,2) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_one_time_fees_total_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_one_time_fees_total_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "one_time_fees_total_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "one_time_fees_total_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_sessional_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_sessional_fee_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "sessional_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "sessional_fee_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_travel_insurance_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_travel_insurance_fee_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "travel_insurance_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "travel_insurance_fee_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_airport_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_airport_fee_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "airport_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "airport_fee_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_accommodation_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_accommodation_fee_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "accommodation_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "accommodation_fee_amount" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_course_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_course_fee_amount" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "course_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "course_fee_amount" integer NOT NULL`);
    }

}
