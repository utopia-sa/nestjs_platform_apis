import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1776175296649 implements MigrationInterface {
    name = 'Migration1776175296649'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "status" character varying NOT NULL DEFAULT 'created'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "status"`);
    }

}
