import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1770207317522 implements MigrationInterface {
    name = 'Migration1770207317522'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "rate_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_d3af86d285114910b83d8d48fdf" FOREIGN KEY ("rate_id") REFERENCES "utopia_platform"."currency_exchange_rates"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_d3af86d285114910b83d8d48fdf"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "rate_id"`);
    }

}
