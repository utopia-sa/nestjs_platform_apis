import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758628512410 implements MigrationInterface {
    name = 'Migration1758628512410'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."cities" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying(100) NOT NULL, "iso_code" character varying NOT NULL, "latitude" character varying NOT NULL, "longitude" character varying NOT NULL, "country_id" uuid, CONSTRAINT "PK_4762ffb6e5d198cfec5606bc11e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."countries" ALTER COLUMN "name_lower_case" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."cities" ADD CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."cities" DROP CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."countries" ALTER COLUMN "name_lower_case" SET NOT NULL`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."cities"`);
    }

}
