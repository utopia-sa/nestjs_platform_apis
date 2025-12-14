import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765705118282 implements MigrationInterface {
    name = 'Migration1765705118282'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_bdfe3b7ddfcceea8224a229f5e0"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "currency_id"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD "currency_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_bdfe3b7ddfcceea8224a229f5e0" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
