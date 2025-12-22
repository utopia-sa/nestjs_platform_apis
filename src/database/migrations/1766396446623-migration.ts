import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766396446623 implements MigrationInterface {
    name = 'Migration1766396446623'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "from_weeks"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "from_weeks" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "to_weeks"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "to_weeks" integer NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ALTER COLUMN "currency_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_c74a873f700cfd395dea60c6b13"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "accommodation_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe" UNIQUE ("course_id", "accommodation_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_c74a873f700cfd395dea60c6b13" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_c74a873f700cfd395dea60c6b13"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "accommodation_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "UQ_a3fa393936f253a6bda2e21a4fe" UNIQUE ("course_id", "accommodation_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_c74a873f700cfd395dea60c6b13" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ALTER COLUMN "currency_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "to_weeks"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "to_weeks" date`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" DROP COLUMN "from_weeks"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD "from_weeks" date`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
