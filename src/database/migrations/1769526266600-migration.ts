import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769526266600 implements MigrationInterface {
    name = 'Migration1769526266600'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "accommodation_fee_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_accommodation_fee_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "airport_fee_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_airport_fee_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "travel_insurance_fee_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_travel_insurance_fee_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "sessional_fee_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_sessional_fee_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "one_time_fees_total_amount" SET DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_one_time_fees_total_amount" SET DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_one_time_fees_total_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "one_time_fees_total_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_sessional_fee_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "sessional_fee_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_travel_insurance_fee_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "travel_insurance_fee_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_airport_fee_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "airport_fee_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "multiplied_accommodation_fee_amount" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "accommodation_fee_amount" DROP DEFAULT`);
    }

}
