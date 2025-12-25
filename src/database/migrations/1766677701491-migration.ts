import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766677701491 implements MigrationInterface {
    name = 'Migration1766677701491'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_cbcc23bb679837867c72eeda95e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP COLUMN "sessional_fee_id"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD "sessional_fee_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_cbcc23bb679837867c72eeda95e" FOREIGN KEY ("sessional_fee_id") REFERENCES "utopia_platform"."ib_Sessional_Type_Entity"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
