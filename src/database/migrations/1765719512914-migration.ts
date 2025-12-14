import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765719512914 implements MigrationInterface {
    name = 'Migration1765719512914'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ALTER COLUMN "logo_url" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ALTER COLUMN "logo_url" SET NOT NULL`);
    }

}
