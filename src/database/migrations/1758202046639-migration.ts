import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758202046639 implements MigrationInterface {
    name = 'Migration1758202046639'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."profiles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "legal_name" character varying, "nationality" character varying, "age" character varying, "avatar_url" character varying, "bio" character varying, "country" character varying NOT NULL, "city" character varying NOT NULL, "address" character varying NOT NULL, "user_id" uuid, CONSTRAINT "REL_9e432b7df0d182f8d292902d1a" UNIQUE ("user_id"), CONSTRAINT "PK_8e520eb4da7dc01d0e190447c8e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "owner_name"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_9e432b7df0d182f8d292902d1a2" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_9e432b7df0d182f8d292902d1a2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institutes" ADD "owner_name" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "name" character varying NOT NULL`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."profiles"`);
    }

}
