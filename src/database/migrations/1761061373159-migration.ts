import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1761061373159 implements MigrationInterface {
  name = 'Migration1761061373159';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."assets" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "public_id" character varying NOT NULL, "folder" character varying NOT NULL, "format" character varying NOT NULL, "version" integer, "url" character varying NOT NULL, "secure_url" character varying NOT NULL, "display_name" character varying, "is_system" boolean NOT NULL DEFAULT false, "userId" uuid, CONSTRAINT "PK_da96729a8b113377cfb6a62439c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD CONSTRAINT "FK_d8cf9bdec7d2fad0852aec349c1" FOREIGN KEY ("userId") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP CONSTRAINT "FK_d8cf9bdec7d2fad0852aec349c1"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."assets"`);
  }
}
