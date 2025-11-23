import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1763902741981 implements MigrationInterface {
  name = 'Migration1763902741981';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."pending_users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "identifier" character varying NOT NULL, "type" character varying NOT NULL, "is_verified" boolean NOT NULL DEFAULT false, "expires_at" TIMESTAMP NOT NULL, CONSTRAINT "UQ_a90fbe6bb3b5771e3198ec5ae5d" UNIQUE ("identifier"), CONSTRAINT "PK_4dcd5954b4aecb4d483a5c7e7d8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."otps" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "otp_code" character varying NOT NULL, "expires_at" TIMESTAMP NOT NULL, "is_used" boolean NOT NULL DEFAULT false, "pending_user_id" uuid, "user_id" uuid, CONSTRAINT "PK_91fef5ed60605b854a2115d2410" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6" FOREIGN KEY ("pending_user_id") REFERENCES "utopia_platform"."pending_users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_3938bb24b38ad395af30230bded" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_3938bb24b38ad395af30230bded"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."otps"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."pending_users"`);
  }
}
