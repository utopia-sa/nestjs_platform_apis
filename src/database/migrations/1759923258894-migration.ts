import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1759923258894 implements MigrationInterface {
    name = 'Migration1759923258894'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."forms" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "full_name" character varying NOT NULL, "phone" character varying NOT NULL, "is_pushed_to_crm" boolean NOT NULL, CONSTRAINT "PK_ba062fd30b06814a60756f233da" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "utopia_platform"."forms"`);
    }

}
