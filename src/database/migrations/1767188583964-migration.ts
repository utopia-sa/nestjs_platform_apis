import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767188583964 implements MigrationInterface {
  name = 'Migration1767188583964';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_sessional_fee" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "visibility" boolean NOT NULL DEFAULT true, "start_date" TIMESTAMP NOT NULL DEFAULT now(), "end_date" TIMESTAMP NOT NULL DEFAULT now(), "currency_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, "type_id" uuid, CONSTRAINT "PK_85893d03ab8e8a5129db77e0cff" PRIMARY KEY ("id"))`,
    );
    // await queryRunner.query(
    //   `CREATE UNIQUE INDEX "unique_type_institute_branch_active" ON "utopia_platform"."ib_sessional_fee" ("type_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    // );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" ADD CONSTRAINT "FK_590abf9779c4a2f0830b73ebbbe" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" ADD CONSTRAINT "FK_f0a95fea9bb0672f2943c33e539" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" ADD CONSTRAINT "FK_fdb999be9edbfef87debb3c102d" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_Sessional_Type_Entity"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" DROP CONSTRAINT "FK_fdb999be9edbfef87debb3c102d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" DROP CONSTRAINT "FK_f0a95fea9bb0672f2943c33e539"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" DROP CONSTRAINT "FK_590abf9779c4a2f0830b73ebbbe"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."unique_type_institute_branch_active"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."ib_sessional_fee"`);
  }
}
