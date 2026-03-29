import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1774778940185 implements MigrationInterface {
    name = 'Migration1774778940185'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_47a44116d9de24611e9418c53cb"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_country"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_city"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "is_approved"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "approved_by_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "name" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "phone" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "email" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "is_approved" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_country_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_city_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "approved_by_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "is_profile_completed" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_country" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_city" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_1f654743e06655af5a84ec76660" FOREIGN KEY ("company_country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_b50657cd1ace1c394dbfdfe93ca" FOREIGN KEY ("company_city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_47a44116d9de24611e9418c53cb" FOREIGN KEY ("approved_by_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_47a44116d9de24611e9418c53cb"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_b50657cd1ace1c394dbfdfe93ca"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_1f654743e06655af5a84ec76660"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_city"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_country"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "is_profile_completed"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "approved_by_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_city_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_country_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "is_approved"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "email"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "phone"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "approved_by_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "is_approved" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_city" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_country" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_47a44116d9de24611e9418c53cb" FOREIGN KEY ("approved_by_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
