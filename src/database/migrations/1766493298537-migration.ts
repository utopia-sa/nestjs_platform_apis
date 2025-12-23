import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1766493298537 implements MigrationInterface {
  name = 'Migration1766493298537';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."ib_one_time_fee_type_code_enum" AS ENUM('REGISTRATION', 'BOOK', 'ACCOMMODATION_PLACEMENT')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ADD "code" "utopia_platform"."ib_one_time_fee_type_code_enum" NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fee_type" ADD CONSTRAINT "UQ_8d86730871cdf79b1c4b3ac4600" UNIQUE ("code")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fee_type" DROP CONSTRAINT "UQ_8d86730871cdf79b1c4b3ac4600"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fee_type" DROP COLUMN "code"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."ib_one_time_fee_type_code_enum"`,
    );
  }
}
