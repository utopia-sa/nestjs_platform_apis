import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768232901775 implements MigrationInterface {
  name = 'Migration1768232901775';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."consultation_reply" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "content" character varying NOT NULL, "consultation_id" uuid, "replied_by_id" uuid, CONSTRAINT "PK_a0010db4b9d8eac0e5639ad8760" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation" ADD "replied" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation_reply" ADD CONSTRAINT "FK_890528bb96ccb47e2055d14eb66" FOREIGN KEY ("consultation_id") REFERENCES "utopia_platform"."consultation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation_reply" ADD CONSTRAINT "FK_82fca737870107c9ab9aaac21df" FOREIGN KEY ("replied_by_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation_reply" DROP CONSTRAINT "FK_82fca737870107c9ab9aaac21df"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation_reply" DROP CONSTRAINT "FK_890528bb96ccb47e2055d14eb66"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."consultation" DROP COLUMN "replied"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."consultation_reply"`,
    );
  }
}
