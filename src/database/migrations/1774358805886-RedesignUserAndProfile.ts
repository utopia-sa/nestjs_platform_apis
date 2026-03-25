import { MigrationInterface, QueryRunner } from "typeorm";

export class RedesignUserAndProfile1774358805886 implements MigrationInterface {
    name = 'RedesignUserAndProfile1774358805886'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."platforms" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, CONSTRAINT "UQ_6add27e349b6905c85e016fa2c4" UNIQUE ("name"), CONSTRAINT "PK_3b879853678f7368d46e52b81c6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."business_profiles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "job_title" character varying, "company_name" character varying, "company_country" character varying, "company_city" character varying, "company_postal_code" character varying, "company_address" character varying, "commercial_register_extract_id" uuid, "user_id" uuid, CONSTRAINT "REL_1ceee77c549695cfc7c246224e" UNIQUE ("user_id"), CONSTRAINT "PK_29525485b1db8e87caf6a5ef042" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."user_platforms" ("users_id" uuid NOT NULL, "platforms_id" uuid NOT NULL, CONSTRAINT "PK_e3ef1e7928e598c720bf8711993" PRIMARY KEY ("users_id", "platforms_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_08307dcc8cc99706fb58bcf1e3" ON "utopia_platform"."user_platforms" ("users_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_d959316ca9d07323c2f05a309b" ON "utopia_platform"."user_platforms" ("platforms_id") `);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" ADD "platform" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_a2b73af5b40212059619d34be79" FOREIGN KEY ("commercial_register_extract_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_1ceee77c549695cfc7c246224ef" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "FK_08307dcc8cc99706fb58bcf1e3b" FOREIGN KEY ("users_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_platforms" ADD CONSTRAINT "FK_d959316ca9d07323c2f05a309bf" FOREIGN KEY ("platforms_id") REFERENCES "utopia_platform"."platforms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "FK_d959316ca9d07323c2f05a309bf"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_platforms" DROP CONSTRAINT "FK_08307dcc8cc99706fb58bcf1e3b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_1ceee77c549695cfc7c246224ef"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_a2b73af5b40212059619d34be79"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "platform"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_d959316ca9d07323c2f05a309b"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_08307dcc8cc99706fb58bcf1e3"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."user_platforms"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."business_profiles"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."platforms"`);
    }

}
