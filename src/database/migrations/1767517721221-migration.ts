import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767517721221 implements MigrationInterface {
    name = 'Migration1767517721221'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "visibility" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "visibility"`);
    }

}
