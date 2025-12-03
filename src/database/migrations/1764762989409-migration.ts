import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1764762989409 implements MigrationInterface {
  name = 'Migration1764762989409';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`truncate "utopia_platform".otps;`);

    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_3938bb24b38ad395af30230bded"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP COLUMN "is_used"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."otps_purpose_enum" AS ENUM('account_verification', 'password_reset', 'login')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD "purpose" "utopia_platform"."otps_purpose_enum" NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD "is_verified" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "CHK_b5d3650fbf224d9404d08f03a2" CHECK ("pending_user_id" IS NOT NULL OR "user_id" IS NOT NULL)`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6" FOREIGN KEY ("pending_user_id") REFERENCES "utopia_platform"."pending_users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_3938bb24b38ad395af30230bded" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_3938bb24b38ad395af30230bded"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "CHK_b5d3650fbf224d9404d08f03a2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP COLUMN "is_verified"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP COLUMN "purpose"`,
    );
    await queryRunner.query(`DROP TYPE "utopia_platform"."otps_purpose_enum"`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD "is_used" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6" FOREIGN KEY ("pending_user_id") REFERENCES "utopia_platform"."pending_users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_3938bb24b38ad395af30230bded" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
