import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1768123651944 implements MigrationInterface {
  name = 'Migration1768123651944';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."invite_tokens" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "token" character varying NOT NULL, "pending_user_id" uuid, CONSTRAINT "UQ_1b428e1defa2fd21e8f770e93f5" UNIQUE ("token"), CONSTRAINT "REL_1516f366a6cddf1e4cb491aab1" UNIQUE ("pending_user_id"), CONSTRAINT "PK_5a05a43816424a1abac69e1f8a5" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "invite_token"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."invite_tokens" ADD CONSTRAINT "FK_1516f366a6cddf1e4cb491aab18" FOREIGN KEY ("pending_user_id") REFERENCES "utopia_platform"."pending_users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."invite_tokens" DROP CONSTRAINT "FK_1516f366a6cddf1e4cb491aab18"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."pending_users" ADD "invite_token" character varying`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."invite_tokens"`);
  }
}
