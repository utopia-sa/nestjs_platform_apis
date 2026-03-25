import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatePlatformEntityDescription1774422040655 implements MigrationInterface {
    name = 'UpdatePlatformEntityDescription1774422040655'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."platforms" ADD "description" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."platforms" DROP COLUMN "description"`);
    }

}
