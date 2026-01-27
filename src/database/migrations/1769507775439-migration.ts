import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769507775439 implements MigrationInterface {
    name = 'Migration1769507775439'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."partner_applications" RENAME COLUMN "replied" TO "is_replied"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."partner_applications" RENAME COLUMN "is_replied" TO "replied"`);
    }

}
