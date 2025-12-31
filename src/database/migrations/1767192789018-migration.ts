import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767192789018 implements MigrationInterface {
    name = 'Migration1767192789018'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_discount" ADD "visibility" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_discount" DROP COLUMN "visibility"`);
    }

}
