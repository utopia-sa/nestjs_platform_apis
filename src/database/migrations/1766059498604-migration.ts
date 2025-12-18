import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766059498604 implements MigrationInterface {
    name = 'Migration1766059498604'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fee_types" ALTER COLUMN "name_ar" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fee_types" DROP CONSTRAINT "UQ_02b1b576a6ad44e504fc629dca9"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fee_types" ADD CONSTRAINT "UQ_02b1b576a6ad44e504fc629dca9" UNIQUE ("name_ar")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_supplement_fee_types" ALTER COLUMN "name_ar" SET NOT NULL`);
    }

}
