import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1759862668681 implements MigrationInterface {
    name = 'Migration1759862668681'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."services" ADD "visibility" boolean NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."services" DROP COLUMN "visibility"`);
    }

}
