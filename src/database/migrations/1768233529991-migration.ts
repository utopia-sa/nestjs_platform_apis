import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1768233529991 implements MigrationInterface {
    name = 'Migration1768233529991'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."consultation_reply" ALTER COLUMN "content" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."consultation_reply" ALTER COLUMN "content" SET NOT NULL`);
    }

}
