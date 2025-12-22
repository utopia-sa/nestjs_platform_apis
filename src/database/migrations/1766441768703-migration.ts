import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766441768703 implements MigrationInterface {
    name = 'Migration1766441768703'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_57bcc7ce7a44f49aff7394f37e7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_430e88e56eae05680f06391d008"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP COLUMN "currency_id_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP COLUMN "institute_branch_id_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD "currency_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD "institute_branch_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_7a6a1242cd675431840b3298c2a" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_aa6d67000501fd19142448df00d" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_aa6d67000501fd19142448df00d"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_7a6a1242cd675431840b3298c2a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP COLUMN "institute_branch_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP COLUMN "currency_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD "institute_branch_id_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD "currency_id_id" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_430e88e56eae05680f06391d008" FOREIGN KEY ("currency_id_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_57bcc7ce7a44f49aff7394f37e7" FOREIGN KEY ("institute_branch_id_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
