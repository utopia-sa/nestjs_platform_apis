import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766325843482 implements MigrationInterface {
    name = 'Migration1766325843482'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" ADD "sort_number" integer NOT NULL DEFAULT '1'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_types" DROP COLUMN "sort_number"`);
    }

}
