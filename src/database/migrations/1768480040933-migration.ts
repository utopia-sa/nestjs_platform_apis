import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1768480040933 implements MigrationInterface {
    name = 'Migration1768480040933'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_c1b21fd51a7f4b13dde9f3c6f7e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "sessional_fee_id"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "sessional_fee_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_c1b21fd51a7f4b13dde9f3c6f7e" FOREIGN KEY ("sessional_fee_id") REFERENCES "utopia_platform"."ib_sessional_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
