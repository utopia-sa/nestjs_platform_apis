import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1777284465321 implements MigrationInterface {
    name = 'Migration1777284465321'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_1f654743e06655af5a84ec76660"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_67b5ece22c3b4de295f2ca0b6c2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_b50657cd1ace1c394dbfdfe93ca"`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."companies" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying, "postal_code" character varying, "address" character varying, "certificate_url" character varying, "country_id" uuid, "city_id" uuid, "certificate_id" uuid, CONSTRAINT "PK_d4bc3e82a314fa9e29f652c2c22" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_country_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_city_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "certificate_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_name"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_postal_code"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_address"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "certificate_url"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."companies" ADD CONSTRAINT "FK_c0b822f1f2592917b52bd7368ba" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."companies" ADD CONSTRAINT "FK_6398f263de442e9becb2b7b68d3" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."companies" ADD CONSTRAINT "FK_632bd84cdec05d4569134b5e192" FOREIGN KEY ("certificate_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_f52c118dcf2ad7ae862b4a42e5a" FOREIGN KEY ("company_id") REFERENCES "utopia_platform"."companies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP CONSTRAINT "FK_f52c118dcf2ad7ae862b4a42e5a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."companies" DROP CONSTRAINT "FK_632bd84cdec05d4569134b5e192"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."companies" DROP CONSTRAINT "FK_6398f263de442e9becb2b7b68d3"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."companies" DROP CONSTRAINT "FK_c0b822f1f2592917b52bd7368ba"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "company_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "certificate_url" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_address" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_postal_code" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_name" character varying`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "certificate_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_city_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "company_country_id" uuid`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."companies"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_b50657cd1ace1c394dbfdfe93ca" FOREIGN KEY ("company_city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_67b5ece22c3b4de295f2ca0b6c2" FOREIGN KEY ("certificate_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD CONSTRAINT "FK_1f654743e06655af5a84ec76660" FOREIGN KEY ("company_country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
