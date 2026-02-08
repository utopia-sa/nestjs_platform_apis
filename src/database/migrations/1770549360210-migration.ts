import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1770549360210 implements MigrationInterface {
    name = 'Migration1770549360210'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "travel_insurance_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_5538f60ae58b0c7264504d09a8e" FOREIGN KEY ("travel_insurance_id") REFERENCES "utopia_platform"."ib_travel_insurance"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_5538f60ae58b0c7264504d09a8e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "travel_insurance_id"`);
    }

}
