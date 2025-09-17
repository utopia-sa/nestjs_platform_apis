import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758110876317 implements MigrationInterface {
    name = 'Migration1758110876317'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TYPE "utopia_platform"."applications_status_enum" RENAME TO "applications_status_enum_old"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."applications_status_enum" AS ENUM('PENDING', 'PROCESSING', 'CANCELED', 'DEAL')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" TYPE "utopia_platform"."applications_status_enum" USING "status"::"text"::"utopia_platform"."applications_status_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" SET DEFAULT 'PENDING'`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."applications_status_enum_old"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "utopia_platform"."applications_status_enum_old" AS ENUM('PENDING')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" TYPE "utopia_platform"."applications_status_enum_old" USING "status"::"text"::"utopia_platform"."applications_status_enum_old"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" SET DEFAULT 'PENDING'`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."applications_status_enum"`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."applications_status_enum_old" RENAME TO "applications_status_enum"`);
    }

}
