import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1768905752019 implements MigrationInterface {
    name = 'Migration1768905752019'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_a0b828e9b303449a01434fe0283"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_a922b820eeef29ac1c6800e826a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "airport_fee_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "travel_insurance_fee_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "user_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_a0b828e9b303449a01434fe0283" FOREIGN KEY ("airport_fee_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_a922b820eeef29ac1c6800e826a" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_a922b820eeef29ac1c6800e826a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_a0b828e9b303449a01434fe0283"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "user_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "travel_insurance_fee_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "airport_fee_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_a922b820eeef29ac1c6800e826a" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_bd1a80332a6e059c5a9f4472e55" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_a0b828e9b303449a01434fe0283" FOREIGN KEY ("airport_fee_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
