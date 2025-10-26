import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1761468980893 implements MigrationInterface {
  name = 'Migration1761468980893';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP CONSTRAINT "FK_d8cf9bdec7d2fad0852aec349c1"`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."asset-type" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, CONSTRAINT "PK_71cc0f907588c691ab3d31c8c2b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "version"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "userId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "display_name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "secure_url"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "public_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "folder"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "format"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "file_id" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "file_type" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "mime" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "thumbnail" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "file_path" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "size" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "width" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "height" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "version_id" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "version_name" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "is_private_file" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "type_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "user_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD CONSTRAINT "FK_7126d40b8466efb8375216d6d02" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."asset-type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD CONSTRAINT "FK_95e68ec694262926f1af7176a1e" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP CONSTRAINT "FK_95e68ec694262926f1af7176a1e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP CONSTRAINT "FK_7126d40b8466efb8375216d6d02"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "user_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "type_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "is_private_file"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "version_name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "version_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "height"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "width"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "size"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "file_path"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "thumbnail"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "mime"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "file_type"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP COLUMN "file_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "format" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "folder" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "public_id" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "secure_url" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "display_name" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "userId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD "version" integer`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."asset-type"`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD CONSTRAINT "FK_d8cf9bdec7d2fad0852aec349c1" FOREIGN KEY ("userId") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
