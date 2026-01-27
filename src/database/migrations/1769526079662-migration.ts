import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769526079662 implements MigrationInterface {
    name = 'Migration1769526079662'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "total_price"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "total_price" numeric(10,2) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "total_price"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "total_price" integer NOT NULL`);
    }

}
