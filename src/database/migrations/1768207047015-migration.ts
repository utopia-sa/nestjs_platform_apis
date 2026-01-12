import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1768207047015 implements MigrationInterface {
    name = 'Migration1768207047015'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD "brief_ar" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "brief_ar"`);
    }

}
