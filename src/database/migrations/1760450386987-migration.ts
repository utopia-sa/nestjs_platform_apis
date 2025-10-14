import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760450386987 implements MigrationInterface {
  name = 'Migration1760450386987';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`drop table if exists "utopia_platform".programs;`);
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."packages" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, "visibility" boolean NOT NULL DEFAULT true, "duration_in_weeks" numeric NOT NULL, "original_price" numeric(10,2) NOT NULL, "discount_percentage" numeric(5,2) NOT NULL, "discount_amount" numeric(10,2) NOT NULL, "img_url" character varying, "institute_branch_id" uuid, "service_id" uuid, "owner_id" uuid, CONSTRAINT "PK_020801f620e21f943ead9311c98" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_00028ec8ab1d2dbe4f708b46be9" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_066c8f04fb6d7a99cc0b1d31ed1" FOREIGN KEY ("service_id") REFERENCES "utopia_platform"."services"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_d42766aa54d600912005b1d7469" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_d42766aa54d600912005b1d7469"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_066c8f04fb6d7a99cc0b1d31ed1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_00028ec8ab1d2dbe4f708b46be9"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."packages"`);
  }
}
