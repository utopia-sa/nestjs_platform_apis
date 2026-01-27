import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769508476563 implements MigrationInterface {
    name = 'Migration1769508476563'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."consultation" RENAME COLUMN "replied" TO "is_replied"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."consultation" RENAME COLUMN "is_replied" TO "replied"`);
    }

}
