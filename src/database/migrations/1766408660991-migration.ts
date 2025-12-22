import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766408660991 implements MigrationInterface {
    name = 'Migration1766408660991'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."airport" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "visibility" boolean NOT NULL DEFAULT true, "city_id" uuid NOT NULL, CONSTRAINT "PK_ea1ecba8dec9bee0cb60194e788" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."airport" ADD CONSTRAINT "FK_8dd342028aac7d008d0eaec57ee" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."airport" DROP CONSTRAINT "FK_8dd342028aac7d008d0eaec57ee"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."airport"`);
    }

}
