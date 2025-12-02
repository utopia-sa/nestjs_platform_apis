import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1764676496388 implements MigrationInterface {
  name = 'Migration1764676496388';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."package_extra_prices" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "title" character varying NOT NULL, "title_ar" character varying NOT NULL, "amount" integer NOT NULL, "currency_id" uuid, "package_id" uuid, CONSTRAINT "PK_6317f20be7fb306b27cc42798b1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD "phone" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD "email" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD "christmas_week_count" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD "accommodation_fee" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ALTER COLUMN "type" SET DEFAULT 'Email'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_extra_prices" ADD CONSTRAINT "FK_4fc2cbbc06c1a85479375b40698" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_extra_prices" ADD CONSTRAINT "FK_4333982288183ca65c54d166a7a" FOREIGN KEY ("package_id") REFERENCES "utopia_platform"."packages"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_extra_prices" DROP CONSTRAINT "FK_4333982288183ca65c54d166a7a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_extra_prices" DROP CONSTRAINT "FK_4fc2cbbc06c1a85479375b40698"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ALTER COLUMN "type" SET DEFAULT 'email'`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP COLUMN "accommodation_fee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP COLUMN "christmas_week_count"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP COLUMN "email"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP COLUMN "phone"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."package_extra_prices"`,
    );
  }
}
