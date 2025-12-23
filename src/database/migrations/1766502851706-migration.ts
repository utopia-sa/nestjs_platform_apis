import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766502851706 implements MigrationInterface {
    name = 'Migration1766502851706'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" ADD "sort_number" integer DEFAULT '1'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" DROP COLUMN "sort_number"`);
    }

}
