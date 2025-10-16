import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1760608937016 implements MigrationInterface {
  name = 'Migration1760608937016';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."durations" ("id" SERIAL NOT NULL, "from_weeks" integer NOT NULL, "to_weeks" integer NOT NULL, CONSTRAINT "PK_38e47ad542ac922ff078dcc96bc" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."package_duration_price" ("id" SERIAL NOT NULL, "price" numeric(10,2) NOT NULL, "package_id" uuid, "duration_id" integer, CONSTRAINT "PK_c0426469352df8d20d79a02585d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."currencies" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "symbol" character varying NOT NULL, CONSTRAINT "PK_d528c54860c4182db13548e08c4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "discount_amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "duration_in_weeks"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "original_price"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "discount_percentage"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "name_ar" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_price" ADD CONSTRAINT "FK_750278869b40d3d2e05a96c4201" FOREIGN KEY ("package_id") REFERENCES "utopia_platform"."packages"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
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
      `ALTER TABLE "utopia_platform"."package_duration_price" DROP CONSTRAINT "FK_750278869b40d3d2e05a96c4201"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "name_ar" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "discount_percentage" numeric(5,2)`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "original_price" numeric(10,2) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "duration_in_weeks" numeric NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "discount_amount" numeric(10,2)`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."currencies"`);
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."package_duration_price"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."durations"`);
  }
}
