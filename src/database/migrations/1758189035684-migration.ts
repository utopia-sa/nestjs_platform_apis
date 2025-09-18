import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758189035684 implements MigrationInterface {
    name = 'Migration1758189035684'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" RENAME COLUMN "username" TO "name"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" RENAME COLUMN "name" TO "username"`);
    }

}
