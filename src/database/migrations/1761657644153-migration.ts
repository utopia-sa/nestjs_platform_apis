import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1761657644153 implements MigrationInterface {
  name = 'Migration1761657644153';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "is_system"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "width"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "height"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "is_private_file"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "version_name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "file_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "mime"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "thumbnail"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "version_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "provider_identifier" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD "avatar_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD "avatar_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."asset-type" DROP COLUMN "name"`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."asset-type_name_enum" AS ENUM('avatar', 'institute', 'package')`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."asset-type" ADD "name" "utopia_platform"."asset-type_name_enum" NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "size"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "size" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ALTER COLUMN "file_path" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ALTER COLUMN "avatar_url" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_768e6771e0ced8d2993a088b2f3" FOREIGN KEY ("avatar_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD CONSTRAINT "FK_b5cd4c99d96b8503b198a9b3e96" FOREIGN KEY ("avatar_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP CONSTRAINT "FK_b5cd4c99d96b8503b198a9b3e96"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_768e6771e0ced8d2993a088b2f3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ALTER COLUMN "avatar_url" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ALTER COLUMN "file_path" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "size"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "size" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."asset-type" DROP COLUMN "name"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."asset-type_name_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."asset-type" ADD "name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP COLUMN "avatar_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP COLUMN "avatar_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "provider_identifier"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "version_id" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "thumbnail" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "mime" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "file_id" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "version_name" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "is_private_file" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "height" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "width" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "is_system" boolean NOT NULL DEFAULT false`,
    );
  }
}
