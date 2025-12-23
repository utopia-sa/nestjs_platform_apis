import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766499795683 implements MigrationInterface {
    name = 'Migration1766499795683'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" DROP COLUMN "stating_date"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ADD "starting_date" TIMESTAMP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ALTER COLUMN "ending_date" SET NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ALTER COLUMN "ending_date" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" DROP COLUMN "starting_date"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."courses" ADD "stating_date" TIMESTAMP`);
    }

}
