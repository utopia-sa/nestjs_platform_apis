import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767269523651 implements MigrationInterface {
    name = 'Migration1767269523651'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_Sessional_Type_Entity" DROP CONSTRAINT "UQ_4d82a0cf653a865bb8c3b244750"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "UQ_83ae6e6f70a0888aa01881406dc"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_map" DROP CONSTRAINT "UQ_adf393b82fad541190c93ebf9fd"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."favorites" DROP CONSTRAINT "UQ_2a860b6e7d3f21fcf0b8bdb4cf2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" DROP CONSTRAINT "UQ_6bcdf13ac854b83be510830708a"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_UNIQUE_ONE_TIME_FEE_TYPE" ON "utopia_platform"."ib_one_time_fee_type" ("name") WHERE "deleted_date" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_UNIQUE_SESSIONAL_TYPE" ON "utopia_platform"."ib_Sessional_Type_Entity" ("name") WHERE "deleted_date" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_UNIQUE_ACCOMMODATION" ON "utopia_platform"."accommodations" ("accommodation_type_id", "institute_branch_id") WHERE "deleted_date" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_UNIQUE_PACKAGE_DURATION_MAP" ON "utopia_platform"."package_duration_map" ("package_id", "duration_id") WHERE "deleted_date" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_UNIQUE_PACKAGE" ON "utopia_platform"."packages" ("course_id", "accommodation_id") WHERE "deleted_date" IS NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_UNIQUE_FAVORITES" ON "utopia_platform"."favorites" ("user_id", "package_id") WHERE "deleted_date" IS NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_UNIQUE_FAVORITES"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_UNIQUE_PACKAGE"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_UNIQUE_PACKAGE_DURATION_MAP"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_UNIQUE_ACCOMMODATION"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_UNIQUE_SESSIONAL_TYPE"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_UNIQUE_ONE_TIME_FEE_TYPE"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ADD CONSTRAINT "UQ_6bcdf13ac854b83be510830708a" UNIQUE ("name")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."favorites" ADD CONSTRAINT "UQ_2a860b6e7d3f21fcf0b8bdb4cf2" UNIQUE ("user_id", "package_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe" UNIQUE ("course_id", "accommodation_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_map" ADD CONSTRAINT "UQ_adf393b82fad541190c93ebf9fd" UNIQUE ("package_id", "duration_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "UQ_83ae6e6f70a0888aa01881406dc" UNIQUE ("accommodation_type_id", "institute_branch_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_Sessional_Type_Entity" ADD CONSTRAINT "UQ_4d82a0cf653a865bb8c3b244750" UNIQUE ("name", "name_ar")`);
    }

}
