import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1774792635313 implements MigrationInterface {
    name = 'Migration1774792635313'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP COLUMN "country"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP COLUMN "city"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_country"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_city"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD "country_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD "city_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_c38925c995183f76ad28090272c" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_6783d82f8f60c74b0952228da43" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_6783d82f8f60c74b0952228da43"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_c38925c995183f76ad28090272c"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP COLUMN "city_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP COLUMN "country_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_city" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_country" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD "city" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD "country" character varying`);
    }

}
