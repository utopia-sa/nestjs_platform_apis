import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1768822571713 implements MigrationInterface {
    name = 'Migration1768822571713'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_cc382c6f1587b66863085c4c78b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "UQ_cc382c6f1587b66863085c4c78b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "travel_insurance_id"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD "travel_insurance_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "UQ_cc382c6f1587b66863085c4c78b" UNIQUE ("travel_insurance_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_cc382c6f1587b66863085c4c78b" FOREIGN KEY ("travel_insurance_id") REFERENCES "utopia_platform"."ib_travel_insurance"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
