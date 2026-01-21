import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769002763041 implements MigrationInterface {
    name = 'Migration1769002763041'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" ADD "in_package_description" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" ADD "in_package_icon" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_Sessional_Type" ADD "in_package_description" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_Sessional_Type" ADD "in_package_icon" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_Sessional_Type" DROP COLUMN "in_package_icon"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_Sessional_Type" DROP COLUMN "in_package_description"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" DROP COLUMN "in_package_icon"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" DROP COLUMN "in_package_description"`);
    }

}
