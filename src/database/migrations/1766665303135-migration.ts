import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766665303135 implements MigrationInterface {
  name = 'Migration1766665303135';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_50bb486b73be28ef155d35451bb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" RENAME COLUMN "under_age_supplement_id" TO "under_age_supplement_fee_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" RENAME CONSTRAINT "UQ_50bb486b73be28ef155d35451bb" TO "UQ_b1aef8ffdabc1761b564c4bf975"`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."package_course_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "package_id" uuid NOT NULL, "course_fee_id" uuid NOT NULL, CONSTRAINT "PK_d3830216e981fe54691f88d8c5d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD "type_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD CONSTRAINT "FK_805dc34fd0a45ac983b39a153b4" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_Sessional_Type_Entity"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_b1aef8ffdabc1761b564c4bf975" FOREIGN KEY ("under_age_supplement_fee_id") REFERENCES "utopia_platform"."accommodation_underAge_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_course_fees" ADD CONSTRAINT "FK_371aec5ad0259d1ed26212c9084" FOREIGN KEY ("package_id") REFERENCES "utopia_platform"."packages"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_course_fees" ADD CONSTRAINT "FK_4a723461a355acba62638bf599c" FOREIGN KEY ("course_fee_id") REFERENCES "utopia_platform"."course_fees"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_course_fees" DROP CONSTRAINT "FK_4a723461a355acba62638bf599c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_course_fees" DROP CONSTRAINT "FK_371aec5ad0259d1ed26212c9084"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_b1aef8ffdabc1761b564c4bf975"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP CONSTRAINT "FK_805dc34fd0a45ac983b39a153b4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP COLUMN "type_id"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."package_course_fees"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" RENAME CONSTRAINT "UQ_b1aef8ffdabc1761b564c4bf975" TO "UQ_50bb486b73be28ef155d35451bb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" RENAME COLUMN "under_age_supplement_fee_id" TO "under_age_supplement_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_50bb486b73be28ef155d35451bb" FOREIGN KEY ("under_age_supplement_id") REFERENCES "utopia_platform"."accommodation_underAge_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
