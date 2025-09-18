import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758188117274 implements MigrationInterface {
    name = 'Migration1758188117274'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "mobile"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "phone" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "UQ_a000cca60bcf04454e727699490" UNIQUE ("phone")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email")`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."applications_status_enum" RENAME TO "applications_status_enum_old"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."applications_status_enum" AS ENUM('NOT_COMPLETED', 'PENDING', 'PROCESSING', 'CANCELED', 'DEAL')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" TYPE "utopia_platform"."applications_status_enum" USING "status"::"text"::"utopia_platform"."applications_status_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" SET DEFAULT 'PENDING'`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."applications_status_enum_old"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "utopia_platform"."applications_status_enum_old" AS ENUM('PENDING', 'PROCESSING', 'CANCELED', 'DEAL')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" TYPE "utopia_platform"."applications_status_enum_old" USING "status"::"text"::"utopia_platform"."applications_status_enum_old"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ALTER COLUMN "status" SET DEFAULT 'PENDING'`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."applications_status_enum"`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."applications_status_enum_old" RENAME TO "applications_status_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "UQ_a000cca60bcf04454e727699490"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "phone"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "mobile" character varying NOT NULL`);
    }

}
