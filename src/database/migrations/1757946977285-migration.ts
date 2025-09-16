import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1757946977285 implements MigrationInterface {
    name = 'Migration1757946977285'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD "city" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD "phone" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "phone"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "city"`);
    }

}
