import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1775388241598 implements MigrationInterface {
    name = 'Migration1775388241598'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "discount_percentage"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "total_amount_before_discount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "total_amount_after_discount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "discount_percentage"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "total_amount_before_discount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "total_amount_after_discount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "institute_discount_percentage" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "institute_discount_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "agent_discount_percentage" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "agent_discount_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "institute_discount_percentage" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "institute_discount_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "agent_discount_percentage" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "agent_discount_amount" numeric(10,2) NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "agent_discount_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "agent_discount_percentage"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "institute_discount_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "institute_discount_percentage"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "agent_discount_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "agent_discount_percentage"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "institute_discount_amount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP COLUMN "institute_discount_percentage"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "total_amount_after_discount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "total_amount_before_discount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "discount_percentage" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "total_amount_after_discount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "total_amount_before_discount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD "discount_percentage" numeric(10,2) NOT NULL DEFAULT '0'`);
    }

}
