import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760613723917 implements MigrationInterface {
  name = 'Migration1760613723917';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" ADD "created_date" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" ADD "updated_date" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" ADD "deleted_date" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" DROP CONSTRAINT "FK_fee4e9d3c9b0d6269b1f7021c91"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" DROP CONSTRAINT "PK_38e47ad542ac922ff078dcc96bc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" DROP COLUMN "id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" ADD "id" uuid NOT NULL DEFAULT uuid_generate_v4()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" ADD CONSTRAINT "PK_38e47ad542ac922ff078dcc96bc" PRIMARY KEY ("id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" DROP COLUMN "duration_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" ADD "duration_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" ADD CONSTRAINT "FK_fee4e9d3c9b0d6269b1f7021c91" FOREIGN KEY ("duration_id") REFERENCES "utopia_platform"."durations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" DROP CONSTRAINT "FK_fee4e9d3c9b0d6269b1f7021c91"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" DROP COLUMN "duration_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" ADD "duration_id" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" DROP CONSTRAINT "PK_38e47ad542ac922ff078dcc96bc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" DROP COLUMN "id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" ADD "id" SERIAL NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" ADD CONSTRAINT "PK_38e47ad542ac922ff078dcc96bc" PRIMARY KEY ("id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" ADD CONSTRAINT "FK_fee4e9d3c9b0d6269b1f7021c91" FOREIGN KEY ("duration_id") REFERENCES "utopia_platform"."durations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" DROP COLUMN "deleted_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" DROP COLUMN "updated_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."durations" DROP COLUMN "created_date"`,
    );
  }
}
