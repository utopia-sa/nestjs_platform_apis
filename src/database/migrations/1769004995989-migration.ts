import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769004995989 implements MigrationInterface {
    name = 'Migration1769004995989'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_e529a584f1033b86551c6d844e8"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "accommodation_id" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_e529a584f1033b86551c6d844e8" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_e529a584f1033b86551c6d844e8"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ALTER COLUMN "accommodation_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_e529a584f1033b86551c6d844e8" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
