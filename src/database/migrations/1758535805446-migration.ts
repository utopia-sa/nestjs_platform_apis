import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1758535805446 implements MigrationInterface {
    name = 'Migration1758535805446'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."timezones" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "zone_name" character varying(100) NOT NULL, "gmt_offset" integer NOT NULL, "gmt_offset_name" character varying(20) NOT NULL, "abbreviation" character varying(10) NOT NULL, "tz_name" character varying(100) NOT NULL, "country_id" uuid, CONSTRAINT "PK_589871db156cc7f92942334ab7e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."countries" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying(100) NOT NULL, "iso_code" character varying(2) NOT NULL, "flag" character varying(10), "phone_code" character varying(10), "currency" character varying(10), "latitude" numeric(10,8), "longitude" numeric(11,8), CONSTRAINT "UQ_31d60a54633e88225b40081e187" UNIQUE ("iso_code"), CONSTRAINT "PK_b2d7006793e8697ab3ae2deff18" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."timezones" ADD CONSTRAINT "FK_48602d5df86dc8f80667d256351" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."timezones" DROP CONSTRAINT "FK_48602d5df86dc8f80667d256351"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."countries"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."timezones"`);
    }

}
