import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768997927085 implements MigrationInterface {
  name = 'Migration1768997927085';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."partner_applications" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "email" character varying NOT NULL, "phone" character varying NOT NULL, "job_title" character varying NOT NULL, "institute_name" character varying NOT NULL, "country" character varying NOT NULL, "city" character varying NOT NULL, "postal_code" character varying NOT NULL, "address" character varying NOT NULL, CONSTRAINT "PK_9c52c1e24235ece37d592db8297" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."partner_applications"`,
    );
  }
}
