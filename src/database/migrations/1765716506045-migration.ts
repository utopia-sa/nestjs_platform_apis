import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765716506045 implements MigrationInterface {
    name = 'Migration1765716506045'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" RENAME COLUMN "phones" TO "phone"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "phone"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD "phone" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "phone"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" ADD "phone" text array NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branches" RENAME COLUMN "phone" TO "phones"`);
    }

}
