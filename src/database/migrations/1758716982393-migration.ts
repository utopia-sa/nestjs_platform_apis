import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758716982393 implements MigrationInterface {
    name = 'Migration1758716982393'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD "email" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "email"`);
    }

}
