import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758540474126 implements MigrationInterface {
    name = 'Migration1758540474126'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" RENAME COLUMN "country" TO "country_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "country_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD "country_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD CONSTRAINT "FK_31e54626586216f86ad960d82f4" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP CONSTRAINT "FK_31e54626586216f86ad960d82f4"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "country_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD "country_id" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" RENAME COLUMN "country_id" TO "country"`);
    }

}
