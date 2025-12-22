import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766381711650 implements MigrationInterface {
    name = 'Migration1766381711650'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" ADD "icon_url" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" ADD "icon_url" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" ADD "icon_url" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" ADD "icon_url" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" DROP COLUMN "icon_url"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" DROP COLUMN "icon_url"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" DROP COLUMN "icon_url"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" DROP COLUMN "icon_url"`);
    }

}
