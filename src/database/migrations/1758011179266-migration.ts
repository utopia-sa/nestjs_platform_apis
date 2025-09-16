import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758011179266 implements MigrationInterface {
    name = 'Migration1758011179266'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."category" ADD CONSTRAINT "UQ_23c05c292c439d77b0de816b500" UNIQUE ("name")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."category" DROP CONSTRAINT "UQ_23c05c292c439d77b0de816b500"`);
    }

}
