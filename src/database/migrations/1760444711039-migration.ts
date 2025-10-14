import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1760444711039 implements MigrationInterface {
    name = 'Migration1760444711039'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."programs" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "description" text, "description_ar" text, "visibility" boolean NOT NULL DEFAULT true, "duration_in_weeks" numeric NOT NULL, "price" numeric NOT NULL, "img_url" character varying, "institute_branch_id" uuid NOT NULL, "service_id" uuid NOT NULL, "owner_id" uuid, CONSTRAINT "PK_d43c664bcaafc0e8a06dfd34e05" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."programs" ADD CONSTRAINT "FK_eb5b57618cfd059f7d8084719ce" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."programs" ADD CONSTRAINT "FK_f0785454494549c4d83b29617c7" FOREIGN KEY ("service_id") REFERENCES "utopia_platform"."services"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."programs" ADD CONSTRAINT "FK_a3a550c8827bb78d804292ef5ac" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."programs" DROP CONSTRAINT "FK_a3a550c8827bb78d804292ef5ac"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."programs" DROP CONSTRAINT "FK_f0785454494549c4d83b29617c7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."programs" DROP CONSTRAINT "FK_eb5b57618cfd059f7d8084719ce"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."programs"`);
    }

}
