import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1760651271420 implements MigrationInterface {
    name = 'Migration1760651271420'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "price" integer`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD "currency_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_d01f6d070f3636c142abf28a5a7" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_d01f6d070f3636c142abf28a5a7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "currency_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."packages" DROP COLUMN "price"`);
    }

}
