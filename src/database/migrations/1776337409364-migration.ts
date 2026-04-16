import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1776337409364 implements MigrationInterface {
    name = 'Migration1776337409364'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_requests" ADD "performing_comment" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_requests" DROP COLUMN "performing_comment"`);
    }

}
