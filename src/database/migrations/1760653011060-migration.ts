import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1760653011060 implements MigrationInterface {
    name = 'Migration1760653011060'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."stories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "first_name" character varying NOT NULL, "last_name" character varying NOT NULL, "review" character varying NOT NULL, "score" integer NOT NULL, "avatar_url" character varying NOT NULL, CONSTRAINT "PK_bb6f880b260ed96c452b32a39f0" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "utopia_platform"."stories"`);
    }

}
