import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766696610141 implements MigrationInterface {
    name = 'Migration1766696610141'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "UQ_5e06f6327e98d5c1013a0367fab" UNIQUE ("type_id", "institute_branch_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "UQ_5e06f6327e98d5c1013a0367fab"`);
    }

}
