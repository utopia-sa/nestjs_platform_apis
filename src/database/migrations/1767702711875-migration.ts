import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767702711875 implements MigrationInterface {
    name = 'Migration1767702711875'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."institute_branch_videos" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "description" character varying, "description_ar" character varying, "media_url" character varying NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_346608f53da2e0e7e7f68e82613" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."institute_branch_images" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "img_url" character varying NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_87cf7750765565d93790ad7f6d0" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."asset-type_name_enum" RENAME TO "asset-type_name_enum_old"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."asset-type_name_enum" AS ENUM('avatar', 'institute', 'institute_branch', 'package')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."asset-type" ALTER COLUMN "name" TYPE "utopia_platform"."asset-type_name_enum" USING "name"::"text"::"utopia_platform"."asset-type_name_enum"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."asset-type_name_enum_old"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_videos" ADD CONSTRAINT "FK_31bc132146208c8afdf116c9b5f" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_images" ADD CONSTRAINT "FK_c018fbd262433a2d7e3b1990cb2" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_images" DROP CONSTRAINT "FK_c018fbd262433a2d7e3b1990cb2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_videos" DROP CONSTRAINT "FK_31bc132146208c8afdf116c9b5f"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."asset-type_name_enum_old" AS ENUM('avatar', 'institute', 'package')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."asset-type" ALTER COLUMN "name" TYPE "utopia_platform"."asset-type_name_enum_old" USING "name"::"text"::"utopia_platform"."asset-type_name_enum_old"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."asset-type_name_enum"`);
        await queryRunner.query(`ALTER TYPE "utopia_platform"."asset-type_name_enum_old" RENAME TO "asset-type_name_enum"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."institute_branch_images"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."institute_branch_videos"`);
    }

}
