import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1765969630843 implements MigrationInterface {
    name = 'Migration1765969630843'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."favorites" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "user_id" uuid, "package_id" uuid, CONSTRAINT "PK_890818d27523748dd36a4d1bdc8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "title" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "title_ar" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."favorites" ADD CONSTRAINT "FK_35a6b05ee3b624d0de01ee50593" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."favorites" ADD CONSTRAINT "FK_e09605aae827be388f81bd068dc" FOREIGN KEY ("package_id") REFERENCES "utopia_platform"."packages"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."favorites" DROP CONSTRAINT "FK_e09605aae827be388f81bd068dc"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."favorites" DROP CONSTRAINT "FK_35a6b05ee3b624d0de01ee50593"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "title_ar" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ALTER COLUMN "title" DROP NOT NULL`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."favorites"`);
    }

}
