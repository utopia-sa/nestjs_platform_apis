import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767876717161 implements MigrationInterface {
    name = 'Migration1767876717161'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."assets" ADD "institute_branch_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."assets" ADD CONSTRAINT "FK_890499623441eaaed549c585863" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."assets" DROP CONSTRAINT "FK_890499623441eaaed549c585863"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."assets" DROP COLUMN "institute_branch_id"`);
    }

}
