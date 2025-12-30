import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767100221738 implements MigrationInterface {
  name = 'Migration1767100221738';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" ADD "visibility" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" ADD "visibility" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."ib_airport_transfer_fee_type_code_enum" AS ENUM('ARRIVAL', 'DEPARTURE', 'ARRIVAL_DEPARTURE')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" ADD "code" "utopia_platform"."ib_airport_transfer_fee_type_code_enum" NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" ADD CONSTRAINT "UQ_3d7ae8d4478604a5a9702e5b9e3" UNIQUE ("code")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" DROP CONSTRAINT "UQ_3d7ae8d4478604a5a9702e5b9e3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee_type" DROP COLUMN "code"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."ib_airport_transfer_fee_type_code_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" DROP COLUMN "visibility"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee_Entity" DROP COLUMN "visibility"`,
    );
  }
}
