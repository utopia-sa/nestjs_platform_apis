import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1768122710419 implements MigrationInterface {
    name = 'Migration1768122710419'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" ADD "is_invited" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" ADD "invite_token" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "invite_token"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "is_invited"`);
    }

}
