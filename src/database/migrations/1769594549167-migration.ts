import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769594549167 implements MigrationInterface {
    name = 'Migration1769594549167'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "discount_percentage" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "total_amount_before_discount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "total_amount_after_discount" numeric(10,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "discount_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_555d48c77395dc43554c7067ed6" FOREIGN KEY ("discount_id") REFERENCES "utopia_platform"."ib_discount"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_555d48c77395dc43554c7067ed6"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "discount_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "total_amount_after_discount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "total_amount_before_discount"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "discount_percentage"`);
    }

}
