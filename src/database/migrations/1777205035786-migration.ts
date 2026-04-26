import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1777205035786 implements MigrationInterface {
    name = 'Migration1777205035786'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "rejection_reason"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "rejection_reason" text`);
    }

}
