import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1760615776070 implements MigrationInterface {
    name = 'Migration1760615776070'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_price" ADD "currency_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "name_ar" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_price" ADD CONSTRAINT "FK_b21e8543b6c38c89a4afd9a1d39" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_price" DROP CONSTRAINT "FK_b21e8543b6c38c89a4afd9a1d39"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "name_ar" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_price" DROP COLUMN "currency_id"`);
    }

}
