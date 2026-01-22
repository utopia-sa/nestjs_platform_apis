import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769073292779 implements MigrationInterface {
    name = 'Migration1769073292779'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ADD "in_package_description_ar" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" ADD "in_package_description_ar" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" ADD "in_package_description_ar" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" ADD "in_package_description_ar" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" ADD "in_package_description_ar" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" ADD "in_package_description_ar" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_Sessional_Type" ADD "in_package_description_ar" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_Sessional_Type" DROP COLUMN "in_package_description_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" DROP COLUMN "in_package_description_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" DROP COLUMN "in_package_description_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" DROP COLUMN "in_package_description_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" DROP COLUMN "in_package_description_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" DROP COLUMN "in_package_description_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" DROP COLUMN "in_package_description_ar"`);
    }

}
