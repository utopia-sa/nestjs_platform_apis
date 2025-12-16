import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765811095517 implements MigrationInterface {
  name = 'Migration1765811095517';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."course_fixed_fee_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, CONSTRAINT "UQ_ed80d6588bd3120304ad5f4def6" UNIQUE ("name"), CONSTRAINT "UQ_d6ffa81a195655c2c9646f78741" UNIQUE ("name_ar"), CONSTRAINT "PK_cd23cec2e431f9a965792695ee0" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."course_fixed_fee_types"`,
    );
  }
}
