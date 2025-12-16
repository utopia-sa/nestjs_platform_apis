import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765874700699 implements MigrationInterface {
    name = 'Migration1765874700699'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."course_fixed_fees" ADD "amount" numeric(10,2) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."course_fixed_fees" DROP COLUMN "amount"`);
    }

}
