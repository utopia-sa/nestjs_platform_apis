import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766323027694 implements MigrationInterface {
    name = 'Migration1766323027694'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" ADD "is_default" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" ADD "is_default" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" ADD "is_default" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" ADD "is_default" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_diet_types" DROP COLUMN "is_default"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_bathroom_types" DROP COLUMN "is_default"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_room_types" DROP COLUMN "is_default"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" DROP COLUMN "is_default"`);
    }

}
