import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758010966524 implements MigrationInterface {
    name = 'Migration1758010966524'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."category" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "description" character varying, "owner_id" uuid, CONSTRAINT "PK_9c4e4a89e3674fc9f382d733f03" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."category" ADD CONSTRAINT "FK_730c49ae7771b10f9b2f45cc9db" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."category" DROP CONSTRAINT "FK_730c49ae7771b10f9b2f45cc9db"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."category"`);
    }

}
