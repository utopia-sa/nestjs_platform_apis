import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1766429780560 implements MigrationInterface {
    name = 'Migration1766429780560'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."ib_Sessional_Type_Entity" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "UQ_4d82a0cf653a865bb8c3b244750" UNIQUE ("name", "name_ar"), CONSTRAINT "PK_9b28ce45d9d23638490fbd8de23" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."ib_sessional_fee_Entity" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "start_date" TIMESTAMP NOT NULL DEFAULT now(), "end_date" TIMESTAMP NOT NULL DEFAULT now(), "currency_id_id" uuid NOT NULL, "sessional_fee_id" uuid NOT NULL, "institute_branch_id_id" uuid NOT NULL, CONSTRAINT "PK_0644fbc131a903de1111e2671a3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_430e88e56eae05680f06391d008" FOREIGN KEY ("currency_id_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_cbcc23bb679837867c72eeda95e" FOREIGN KEY ("sessional_fee_id") REFERENCES "utopia_platform"."ib_Sessional_Type_Entity"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_57bcc7ce7a44f49aff7394f37e7" FOREIGN KEY ("institute_branch_id_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_57bcc7ce7a44f49aff7394f37e7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_cbcc23bb679837867c72eeda95e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_430e88e56eae05680f06391d008"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."ib_sessional_fee_Entity"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."ib_Sessional_Type_Entity"`);
    }

}
