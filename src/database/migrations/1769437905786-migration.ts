import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1769437905786 implements MigrationInterface {
    name = 'Migration1769437905786'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."partner_application_reply" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "content" character varying, "partner_application_id" uuid, "replied_by_id" uuid, CONSTRAINT "PK_b2c5a7215159f6d1be8e1a5b9f1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."partner_applications" ADD "replied" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."partner_application_reply" ADD CONSTRAINT "FK_52300f7895a33f02d73f3237fd1" FOREIGN KEY ("partner_application_id") REFERENCES "utopia_platform"."partner_applications"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."partner_application_reply" ADD CONSTRAINT "FK_5827924bb5c9bf42aa79c5ecb25" FOREIGN KEY ("replied_by_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."partner_application_reply" DROP CONSTRAINT "FK_5827924bb5c9bf42aa79c5ecb25"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."partner_application_reply" DROP CONSTRAINT "FK_52300f7895a33f02d73f3237fd1"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."partner_applications" DROP COLUMN "replied"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."partner_application_reply"`);
    }

}
