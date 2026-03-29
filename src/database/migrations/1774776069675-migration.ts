import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1774776069675 implements MigrationInterface {
    name = 'Migration1774776069675'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "is_approved" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "approved_by_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_47a44116d9de24611e9418c53cb" FOREIGN KEY ("approved_by_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_47a44116d9de24611e9418c53cb"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "approved_by_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "is_approved"`);
    }

}
