import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1770120489980 implements MigrationInterface {
    name = 'Migration1770120489980'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "under_age_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "converted_under_age_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "multiplied_under_age_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "under_age_accommodation_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_d40f4e2a46219ffec76af46440e" FOREIGN KEY ("under_age_accommodation_id") REFERENCES "utopia_platform"."accommodation_underAge_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_d40f4e2a46219ffec76af46440e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "under_age_accommodation_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "multiplied_under_age_accommodation_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "converted_under_age_accommodation_fee_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "under_age_accommodation_fee_amount"`);
    }

}
