import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1776253442159 implements MigrationInterface {
    name = 'Migration1776253442159'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."profile_change_fields" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "field_name" character varying NOT NULL, "old_value" jsonb, "new_value" jsonb, "request_id" uuid NOT NULL, CONSTRAINT "PK_237aa54f7eae248b38f429fff91" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."profile_change_requests" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "status" "utopia_platform"."profile_status_enum" NOT NULL, "reason" text, "snapshot" jsonb, "business_profile_id" uuid NOT NULL, "performed_by_id" uuid, CONSTRAINT "PK_3bd64a0a33aaa5c526259a9fb43" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_fields" ADD CONSTRAINT "FK_91ea4d7fb8f75104a5ecb9fb3fe" FOREIGN KEY ("request_id") REFERENCES "utopia_platform"."profile_change_requests"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_requests" ADD CONSTRAINT "FK_0cce83a0d7dec1fd40a8c6302d1" FOREIGN KEY ("business_profile_id") REFERENCES "utopia_platform"."business_profiles"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_requests" ADD CONSTRAINT "FK_e6a3c76158eb77cb99a796006cd" FOREIGN KEY ("performed_by_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_requests" DROP CONSTRAINT "FK_e6a3c76158eb77cb99a796006cd"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_requests" DROP CONSTRAINT "FK_0cce83a0d7dec1fd40a8c6302d1"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_fields" DROP CONSTRAINT "FK_91ea4d7fb8f75104a5ecb9fb3fe"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."profile_change_requests"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."profile_change_fields"`);
    }

}
