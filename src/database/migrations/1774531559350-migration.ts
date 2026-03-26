import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1774531559350 implements MigrationInterface {
    name = 'Migration1774531559350'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ALTER COLUMN "name" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ALTER COLUMN "name" SET NOT NULL`);
    }

}
