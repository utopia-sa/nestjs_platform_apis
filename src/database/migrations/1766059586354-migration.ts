import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766059586354 implements MigrationInterface {
    name = 'Migration1766059586354'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fee_types" ALTER COLUMN "name_ar" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fee_types" DROP CONSTRAINT "UQ_381fdd6349cac7231304ea60b23"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fee_types" ADD CONSTRAINT "UQ_381fdd6349cac7231304ea60b23" UNIQUE ("name_ar")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_one_time_fee_types" ALTER COLUMN "name_ar" SET NOT NULL`);
    }

}
