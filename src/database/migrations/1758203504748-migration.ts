import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758203504748 implements MigrationInterface {
    name = 'Migration1758203504748'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ALTER COLUMN "country" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ALTER COLUMN "city" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ALTER COLUMN "address" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ALTER COLUMN "address" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ALTER COLUMN "city" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ALTER COLUMN "country" SET NOT NULL`);
    }

}
