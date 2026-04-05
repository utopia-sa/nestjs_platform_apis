import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1775389093889 implements MigrationInterface {
    name = 'Migration1775389093889'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "total_in_base" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "total_converted" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "total_in_base" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "total_converted" numeric(10,2) NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "total_converted"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "total_in_base"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "total_converted"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "total_in_base"`);
    }

}
