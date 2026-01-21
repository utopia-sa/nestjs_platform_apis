import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769002975623 implements MigrationInterface {
    name = 'Migration1769002975623'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" ADD "in_package_description" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" ADD "in_package_icon" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" ADD "in_package_description" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" ADD "in_package_icon" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" ADD "in_package_description" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" ADD "in_package_icon" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" ADD "in_package_description" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" ADD "in_package_icon" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" DROP COLUMN "in_package_icon"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" DROP COLUMN "in_package_description"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" DROP COLUMN "in_package_icon"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" DROP COLUMN "in_package_description"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" DROP COLUMN "in_package_icon"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" DROP COLUMN "in_package_description"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" DROP COLUMN "in_package_icon"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" DROP COLUMN "in_package_description"`);
    }

}
