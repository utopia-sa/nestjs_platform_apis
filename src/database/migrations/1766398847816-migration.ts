import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766398847816 implements MigrationInterface {
    name = 'Migration1766398847816'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD "under_age_supplement_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "UQ_50bb486b73be28ef155d35451bb" UNIQUE ("under_age_supplement_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_50bb486b73be28ef155d35451bb" FOREIGN KEY ("under_age_supplement_id") REFERENCES "utopia_platform"."accommodation_underAge_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_50bb486b73be28ef155d35451bb"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "UQ_50bb486b73be28ef155d35451bb"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "under_age_supplement_id"`);
    }

}
