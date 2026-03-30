import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1774873177473 implements MigrationInterface {
    name = 'Migration1774873177473'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_a2b73af5b40212059619d34be79"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "commercial_register_extract_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "certificate_url" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "certificate_id" uuid`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."asset-type_name_enum" RENAME TO "asset-type_name_enum_old"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."asset-type_name_enum" AS ENUM('avatar', 'institute', 'institute_branch', 'package', 'company_certificates')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."asset-type" ALTER COLUMN "name" TYPE "utopia_platform"."asset-type_name_enum" USING "name"::"text"::"utopia_platform"."asset-type_name_enum"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."asset-type_name_enum_old"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_67b5ece22c3b4de295f2ca0b6c2" FOREIGN KEY ("certificate_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_67b5ece22c3b4de295f2ca0b6c2"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."asset-type_name_enum_old" AS ENUM('avatar', 'institute', 'institute_branch', 'package')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."asset-type" ALTER COLUMN "name" TYPE "utopia_platform"."asset-type_name_enum_old" USING "name"::"text"::"utopia_platform"."asset-type_name_enum_old"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."asset-type_name_enum"`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."asset-type_name_enum_old" RENAME TO "asset-type_name_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "certificate_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "certificate_url"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "commercial_register_extract_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_a2b73af5b40212059619d34be79" FOREIGN KEY ("commercial_register_extract_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
