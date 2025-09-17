import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758110664740 implements MigrationInterface {
    name = 'Migration1758110664740'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "utopia_platform"."applications_status_enum" AS ENUM('PENDING')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ADD "status" "utopia_platform"."applications_status_enum" NOT NULL DEFAULT 'PENDING'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" DROP COLUMN "status"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."applications_status_enum"`);
    }

}
