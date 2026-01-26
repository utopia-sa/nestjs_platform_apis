import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769435171234 implements MigrationInterface {
    name = 'Migration1769435171234'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."consultation" DROP COLUMN "visibility"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."consultation" ADD "visibility" boolean NOT NULL DEFAULT true`);
    }

}
