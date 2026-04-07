import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1775563988003 implements MigrationInterface {
    name = 'Migration1775563988003'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_roles" ADD "platform" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_roles" DROP CONSTRAINT "UQ_4a77d431a6b2ac981c342b13c94"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_d49b9da29fbdd506654474b04a" ON "utopia_platform"."user_roles" ("name", "platform") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_d49b9da29fbdd506654474b04a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_roles" ADD CONSTRAINT "UQ_4a77d431a6b2ac981c342b13c94" UNIQUE ("name")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_roles" DROP COLUMN "platform"`);
    }

}
