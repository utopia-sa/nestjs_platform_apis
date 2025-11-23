import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1763911938447 implements MigrationInterface {
    name = 'Migration1763911938447'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "identifier" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ALTER COLUMN "role" SET DEFAULT 'USER'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ALTER COLUMN "role" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "identifier"`);
    }

}
