import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767107305340 implements MigrationInterface {
    name = 'Migration1767107305340'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."package_duration" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "from_week" integer NOT NULL, "to_week" integer NOT NULL, "visibility" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_c68ac45117e56322f8833af405a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."package_duration_map" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "package_id" uuid NOT NULL, "duration_id" uuid NOT NULL, "course_fee_id" uuid NOT NULL, CONSTRAINT "UQ_adf393b82fad541190c93ebf9fd" UNIQUE ("package_id", "duration_id"), CONSTRAINT "PK_3d1a2b934e66b2712e9db85821c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."package_builders" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "course_id" uuid NOT NULL, "user_id" uuid NOT NULL, "accommodation_id" uuid, "travel_insurance_fee_id" uuid, "airport_fee_id" uuid, CONSTRAINT "PK_068a53191148000332dd2a30803" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_map" ADD CONSTRAINT "FK_459d8d022f653636062da59affd" FOREIGN KEY ("package_id") REFERENCES "utopia_platform"."packages"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_map" ADD CONSTRAINT "FK_a6e62c25c01e654b2d929e9e84b" FOREIGN KEY ("duration_id") REFERENCES "utopia_platform"."package_duration"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_map" ADD CONSTRAINT "FK_9e6cf7af77df18896905c9585ae" FOREIGN KEY ("course_fee_id") REFERENCES "utopia_platform"."course_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_16ca7d29f99689d80b30ea4eb9e" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_6681c065aeab258dde590f37724" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_1943b04990f57a98c48179f78cb" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_b64ae35372d7a1c63c7db00b672" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_d165a8a964afb17e9b5e1b3ff02" FOREIGN KEY ("airport_fee_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_d165a8a964afb17e9b5e1b3ff02"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_b64ae35372d7a1c63c7db00b672"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_1943b04990f57a98c48179f78cb"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_6681c065aeab258dde590f37724"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_16ca7d29f99689d80b30ea4eb9e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_map" DROP CONSTRAINT "FK_9e6cf7af77df18896905c9585ae"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_map" DROP CONSTRAINT "FK_a6e62c25c01e654b2d929e9e84b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."package_duration_map" DROP CONSTRAINT "FK_459d8d022f653636062da59affd"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."package_builders"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."package_duration_map"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."package_duration"`);
    }

}
