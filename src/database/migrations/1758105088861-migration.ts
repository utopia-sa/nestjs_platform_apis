import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758105088861 implements MigrationInterface {
    name = 'Migration1758105088861'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ADD "owner_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ADD CONSTRAINT "FK_e57508958bf92b9d9d25231b5e8" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" DROP CONSTRAINT "FK_e57508958bf92b9d9d25231b5e8"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" DROP COLUMN "owner_id"`);
    }

}
