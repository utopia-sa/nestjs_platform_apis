import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769002673141 implements MigrationInterface {
    name = 'Migration1769002673141'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ADD "in_package_description" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ADD "in_package_icon" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" DROP COLUMN "in_package_icon"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" DROP COLUMN "in_package_description"`);
    }

}
