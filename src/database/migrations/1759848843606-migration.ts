import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1759848843606 implements MigrationInterface {
    name = 'Migration1759848843606'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD "visibility" boolean NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "visibility"`);
    }

}
