import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766428396227 implements MigrationInterface {
    name = 'Migration1766428396227'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ALTER COLUMN "name_ar" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ALTER COLUMN "description" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ALTER COLUMN "description_ar" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ALTER COLUMN "description_ar" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ALTER COLUMN "description" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ALTER COLUMN "name_ar" DROP NOT NULL`);
    }

}
