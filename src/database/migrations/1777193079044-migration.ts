import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1777193079044 implements MigrationInterface {
    name = 'Migration1777193079044'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ALTER COLUMN "status" SET DEFAULT 'quotation'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ALTER COLUMN "status" SET DEFAULT 'created'`);
    }

}
