import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765716685320 implements MigrationInterface {
    name = 'Migration1765716685320'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "email"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD "email" character varying`);
    }

}
