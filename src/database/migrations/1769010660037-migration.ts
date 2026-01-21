import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769010660037 implements MigrationInterface {
    name = 'Migration1769010660037'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "is_user" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "is_user"`);
    }

}
