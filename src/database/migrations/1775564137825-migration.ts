import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1775564137825 implements MigrationInterface {
    name = 'Migration1775564137825'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_d49b9da29fbdd506654474b04a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_roles" ALTER COLUMN "platform" SET NOT NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_d49b9da29fbdd506654474b04a" ON "utopia_platform"."user_roles" ("name", "platform") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_d49b9da29fbdd506654474b04a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."user_roles" ALTER COLUMN "platform" DROP NOT NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_d49b9da29fbdd506654474b04a" ON "utopia_platform"."user_roles" ("name", "platform") `);
    }

}
