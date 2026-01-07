import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767818991220 implements MigrationInterface {
  name = 'Migration1767818991220';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."consultation" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "full_name" character varying NOT NULL, "phone_number" character varying NOT NULL, "visibility" boolean NOT NULL DEFAULT true, "category_id" uuid, CONSTRAINT "PK_5203569fac28a4a626c42abe70b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation" ADD CONSTRAINT "FK_26caf6dbd3f3135e4fc092c8ad1" FOREIGN KEY ("category_id") REFERENCES "utopia_platform"."category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation" DROP CONSTRAINT "FK_26caf6dbd3f3135e4fc092c8ad1"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."consultation"`);
  }
}
