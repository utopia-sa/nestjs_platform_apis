import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766566463471 implements MigrationInterface {
    name = 'Migration1766566463471'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD "visibility" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "visibility"`);
    }

}
