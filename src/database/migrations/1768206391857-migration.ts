import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1768206391857 implements MigrationInterface {
    name = 'Migration1768206391857'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD "brief" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "brief"`);
    }

}
