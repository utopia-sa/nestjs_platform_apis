import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1760618647760 implements MigrationInterface {
    name = 'Migration1760618647760'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD "email" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "email"`);
    }

}
