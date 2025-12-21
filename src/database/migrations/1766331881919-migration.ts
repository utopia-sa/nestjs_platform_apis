import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766331881919 implements MigrationInterface {
  name = 'Migration1766331881919';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_underAge_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "currency_id" uuid NOT NULL, CONSTRAINT "PK_4d2ac46c76b694e389aa0ff61b6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "under_age_supplement"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP COLUMN "minimum_age"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_types" ADD CONSTRAINT "UQ_251b333a524eaa7cae35f177516" UNIQUE ("name")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_room_types" ADD CONSTRAINT "UQ_20050aad6878cbba12546f0ba63" UNIQUE ("name")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_bathroom_types" ADD CONSTRAINT "UQ_acd9e58ee39f181974ffaf12ec3" UNIQUE ("name")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_diet_types" ADD CONSTRAINT "UQ_b3bcc889e53bdae5efba3b5ef1f" UNIQUE ("name")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "UQ_83ae6e6f70a0888aa01881406dc" UNIQUE ("accommodation_type_id", "institute_branch_id")`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_underAge_fees" ADD CONSTRAINT "FK_3429e94397f83497a50c74806ab" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_underAge_fees" DROP CONSTRAINT "FK_3429e94397f83497a50c74806ab"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "UQ_83ae6e6f70a0888aa01881406dc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_diet_types" DROP CONSTRAINT "UQ_b3bcc889e53bdae5efba3b5ef1f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_bathroom_types" DROP CONSTRAINT "UQ_acd9e58ee39f181974ffaf12ec3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_room_types" DROP CONSTRAINT "UQ_20050aad6878cbba12546f0ba63"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_types" DROP CONSTRAINT "UQ_251b333a524eaa7cae35f177516"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD "minimum_age" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD "under_age_supplement" integer`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_underAge_fees"`,
    );
  }
}
