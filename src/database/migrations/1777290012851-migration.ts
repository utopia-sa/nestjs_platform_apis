import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1777290012851 implements MigrationInterface {
    name = 'Migration1777290012851'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "office" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "is_active" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "created_by_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "FK_1bbd34899b8e74ef2a7f3212806" FOREIGN KEY ("created_by_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "FK_1bbd34899b8e74ef2a7f3212806"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "created_by_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "is_active"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "office"`);
    }

}
