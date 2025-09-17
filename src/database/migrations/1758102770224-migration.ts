import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758102770224 implements MigrationInterface {
    name = 'Migration1758102770224'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."applications" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "user_legal_name" character varying NOT NULL, "user_email" character varying NOT NULL, "user_phone" character varying NOT NULL, "age" integer NOT NULL, "nationality" character varying NOT NULL, "destination_country" character varying NOT NULL, "destination_city" character varying NOT NULL, "course_duration" character varying NOT NULL, "service_id" uuid NOT NULL, CONSTRAINT "PK_938c0a27255637bde919591888f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" ADD CONSTRAINT "FK_00956e0c71d0d2181783d7e6fb1" FOREIGN KEY ("service_id") REFERENCES "utopia_platform"."services"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."applications" DROP CONSTRAINT "FK_00956e0c71d0d2181783d7e6fb1"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."applications"`);
    }

}
