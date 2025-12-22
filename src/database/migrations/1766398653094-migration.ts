import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766398653094 implements MigrationInterface {
    name = 'Migration1766398653094'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD "deposit_fee_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "UQ_d2ca6532091721e190ff31ce713" UNIQUE ("deposit_fee_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_d2ca6532091721e190ff31ce713" FOREIGN KEY ("deposit_fee_id") REFERENCES "utopia_platform"."accommodation_deposit_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_d2ca6532091721e190ff31ce713"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "UQ_d2ca6532091721e190ff31ce713"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "deposit_fee_id"`);
    }

}
