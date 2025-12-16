import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765889724722 implements MigrationInterface {
    name = 'Migration1765889724722'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_d01f6d070f3636c142abf28a5a7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_d42766aa54d600912005b1d7469"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_066c8f04fb6d7a99cc0b1d31ed1"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_00028ec8ab1d2dbe4f708b46be9"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "visibility"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "institute_branch_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "service_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "owner_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "price"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "currency_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "accommodation_fee"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "name_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "img_url"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "title" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "title_ar" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "course_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "accommodation_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe" UNIQUE ("course_id", "accommodation_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_d87f89309fde9d56cb4db9bfbcf" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_c74a873f700cfd395dea60c6b13" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_c74a873f700cfd395dea60c6b13"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_d87f89309fde9d56cb4db9bfbcf"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "accommodation_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "course_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "title_ar"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "title"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "img_url" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "name_ar" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "name" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "accommodation_fee" integer`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "currency_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "price" integer`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "owner_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "service_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "institute_branch_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "visibility" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_00028ec8ab1d2dbe4f708b46be9" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_066c8f04fb6d7a99cc0b1d31ed1" FOREIGN KEY ("service_id") REFERENCES "utopia_platform"."services"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_d42766aa54d600912005b1d7469" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_d01f6d070f3636c142abf28a5a7" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
