import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1774350740539 implements MigrationInterface {
    name = 'Migration1774350740539'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" RENAME COLUMN "role" TO "role_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" RENAME COLUMN "role" TO "role_id"`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."user_roles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "description" character varying, CONSTRAINT "UQ_4a77d431a6b2ac981c342b13c94" UNIQUE ("name"), CONSTRAINT "PK_8acd5cf26ebd158416f477de799" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "role_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" ADD "role_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "role_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "role_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" ADD CONSTRAINT "FK_43d9605a6f453d1e996f4cedd53" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."user_roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "FK_a2cecd1a3531c0b041e29ba46e1" FOREIGN KEY ("role_id") REFERENCES "utopia_platform"."user_roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "FK_a2cecd1a3531c0b041e29ba46e1"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" DROP CONSTRAINT "FK_43d9605a6f453d1e996f4cedd53"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "role_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "role_id" character varying NOT NULL DEFAULT 'USER'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" DROP COLUMN "role_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" ADD "role_id" character varying NOT NULL DEFAULT 'USER'`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."user_roles"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" RENAME COLUMN "role_id" TO "role"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."pending_users" RENAME COLUMN "role_id" TO "role"`);
    }

}
