import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1759861904875 implements MigrationInterface {
    name = 'Migration1759861904875'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD "logo_url" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "logo_url"`);
    }

}
