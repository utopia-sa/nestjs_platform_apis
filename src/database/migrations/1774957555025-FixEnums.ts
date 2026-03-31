import { MigrationInterface, QueryRunner } from "typeorm";

export class FixEnums1774957555025 implements MigrationInterface {
    name = 'FixEnums1774957555025'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" RENAME COLUMN "is_profile_completed" TO "b2b_profile_status"`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."quotations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "quotation_number" SERIAL NOT NULL, "client_full_name" character varying NOT NULL, "client_email" character varying, "client_phone" character varying NOT NULL, "course_fee_amount" numeric(10,2) NOT NULL, "converted_course_fee_amount" numeric(10,2) NOT NULL, "multiplied_course_fee_amount" numeric(10,2) NOT NULL, "duration_number_of_weeks" integer NOT NULL, "accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "converted_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "multiplied_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "under_age_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "converted_under_age_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "multiplied_under_age_accommodation_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "airport_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "converted_airport_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "multiplied_airport_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "travel_insurance_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "converted_travel_insurance_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "multiplied_travel_insurance_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "sessional_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "converted_sessional_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "multiplied_sessional_fee_amount" numeric(10,2) NOT NULL DEFAULT '0', "one_time_fees_total_amount" numeric(10,2) NOT NULL DEFAULT '0', "converted_one_time_fees_total_amount" numeric(10,2) NOT NULL DEFAULT '0', "multiplied_one_time_fees_total_amount" numeric(10,2) NOT NULL DEFAULT '0', "discount_percentage" numeric(10,2) NOT NULL DEFAULT '0', "total_amount_before_discount" numeric(10,2) NOT NULL DEFAULT '0', "total_amount_after_discount" numeric(10,2) NOT NULL DEFAULT '0', "is_user" boolean NOT NULL DEFAULT false, "age" integer NOT NULL, "starting_date" date NOT NULL, "total_price" numeric(10,2) NOT NULL, "package_id" uuid, "course_id" uuid NOT NULL, "course_fee_id" uuid NOT NULL, "accommodation_id" uuid, "under_age_accommodation_id" uuid, "airport_fee_id" uuid, "travel_insurance_id" uuid, "travel_insurance_fee_id" uuid, "discount_id" uuid, "user_id" uuid, "from_currency_id" uuid NOT NULL, "to_currency_id" uuid NOT NULL, "rate_id" uuid, CONSTRAINT "UQ_ccc512f3c533b8db1c68aba177d" UNIQUE ("quotation_number"), CONSTRAINT "PK_6c00eb8ba181f28c21ffba7ecb1" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."quotations_sessional_fees_ib_sessional_fee" ("quotations_id" uuid NOT NULL, "ib_sessional_fee_id" uuid NOT NULL, CONSTRAINT "PK_93b08104a1caf7b4097baf4a73f" PRIMARY KEY ("quotations_id", "ib_sessional_fee_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_a1a8415288fce4f57b457daef5" ON "utopia_platform"."quotations_sessional_fees_ib_sessional_fee" ("quotations_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_e19aed875a5d69e3065773efba" ON "utopia_platform"."quotations_sessional_fees_ib_sessional_fee" ("ib_sessional_fee_id") `);
        await queryRunner.query(`CREATE TABLE "utopia_platform"."quotations_one_time_fees_ib_one_time_fees" ("quotations_id" uuid NOT NULL, "ib_one_time_fees_id" uuid NOT NULL, CONSTRAINT "PK_fe9168d538ec64f35574ba09119" PRIMARY KEY ("quotations_id", "ib_one_time_fees_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_1df0b41bd62bd09de1a49eaafc" ON "utopia_platform"."quotations_one_time_fees_ib_one_time_fees" ("quotations_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_011f8d5237f55cbb2546f81cf9" ON "utopia_platform"."quotations_one_time_fees_ib_one_time_fees" ("ib_one_time_fees_id") `);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD "quotation_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "UQ_52eb1e54753dda6b4b504c04fb1" UNIQUE ("quotation_id")`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."business_profiles_status_enum" AS ENUM('init', 'pending', 'approved', 'rejected')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" ADD "status" "utopia_platform"."business_profiles_status_enum" NOT NULL DEFAULT 'init'`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "b2b_profile_status"`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."users_b2b_profile_status_enum" AS ENUM('init', 'pending', 'approved', 'rejected')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "b2b_profile_status" "utopia_platform"."users_b2b_profile_status_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_b9b03f1dfd30fdc7eceec93b060" FOREIGN KEY ("package_id") REFERENCES "utopia_platform"."packages"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_9b74052a72eda5e303ef77d2e1b" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_86110cd8a374613fb6686360ef5" FOREIGN KEY ("course_fee_id") REFERENCES "utopia_platform"."course_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_51116308c41b8629ca62a62f8d2" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_439e9643442dee95e7e869a9cab" FOREIGN KEY ("under_age_accommodation_id") REFERENCES "utopia_platform"."accommodation_underAge_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_dcfe492605e5b259fe968ca78d9" FOREIGN KEY ("airport_fee_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_f6bfc6bcb07ebce0220e4a3f6fd" FOREIGN KEY ("travel_insurance_id") REFERENCES "utopia_platform"."ib_travel_insurance"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_690e3d348ad23b0e197e1d12761" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_eed7d85a9594975575b98d0281e" FOREIGN KEY ("discount_id") REFERENCES "utopia_platform"."ib_discount"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_745e9b5cbcf0863a7bbe5c80424" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_a139d41bad233238c376155506b" FOREIGN KEY ("from_currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_6a1318f3a71bcc5f7a1e6b3ae75" FOREIGN KEY ("to_currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" ADD CONSTRAINT "FK_bb8a56f8680b64b16a9802223b6" FOREIGN KEY ("rate_id") REFERENCES "utopia_platform"."currency_exchange_rates"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" ADD CONSTRAINT "FK_52eb1e54753dda6b4b504c04fb1" FOREIGN KEY ("quotation_id") REFERENCES "utopia_platform"."quotations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations_sessional_fees_ib_sessional_fee" ADD CONSTRAINT "FK_a1a8415288fce4f57b457daef59" FOREIGN KEY ("quotations_id") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations_sessional_fees_ib_sessional_fee" ADD CONSTRAINT "FK_e19aed875a5d69e3065773efba8" FOREIGN KEY ("ib_sessional_fee_id") REFERENCES "utopia_platform"."ib_sessional_fee"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations_one_time_fees_ib_one_time_fees" ADD CONSTRAINT "FK_1df0b41bd62bd09de1a49eaafc8" FOREIGN KEY ("quotations_id") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations_one_time_fees_ib_one_time_fees" ADD CONSTRAINT "FK_011f8d5237f55cbb2546f81cf91" FOREIGN KEY ("ib_one_time_fees_id") REFERENCES "utopia_platform"."ib_one_time_fees"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations_one_time_fees_ib_one_time_fees" DROP CONSTRAINT "FK_011f8d5237f55cbb2546f81cf91"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations_one_time_fees_ib_one_time_fees" DROP CONSTRAINT "FK_1df0b41bd62bd09de1a49eaafc8"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations_sessional_fees_ib_sessional_fee" DROP CONSTRAINT "FK_e19aed875a5d69e3065773efba8"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations_sessional_fees_ib_sessional_fee" DROP CONSTRAINT "FK_a1a8415288fce4f57b457daef59"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "FK_52eb1e54753dda6b4b504c04fb1"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_bb8a56f8680b64b16a9802223b6"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_6a1318f3a71bcc5f7a1e6b3ae75"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_a139d41bad233238c376155506b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_745e9b5cbcf0863a7bbe5c80424"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_eed7d85a9594975575b98d0281e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_690e3d348ad23b0e197e1d12761"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_f6bfc6bcb07ebce0220e4a3f6fd"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_dcfe492605e5b259fe968ca78d9"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_439e9643442dee95e7e869a9cab"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_51116308c41b8629ca62a62f8d2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_86110cd8a374613fb6686360ef5"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_9b74052a72eda5e303ef77d2e1b"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotations" DROP CONSTRAINT "FK_b9b03f1dfd30fdc7eceec93b060"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "b2b_profile_status"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."users_b2b_profile_status_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "b2b_profile_status" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."business_profiles" DROP COLUMN "status"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."business_profiles_status_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP CONSTRAINT "UQ_52eb1e54753dda6b4b504c04fb1"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."orders" DROP COLUMN "quotation_id"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_011f8d5237f55cbb2546f81cf9"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_1df0b41bd62bd09de1a49eaafc"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."quotations_one_time_fees_ib_one_time_fees"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_e19aed875a5d69e3065773efba"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_a1a8415288fce4f57b457daef5"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."quotations_sessional_fees_ib_sessional_fee"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."quotations"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" RENAME COLUMN "b2b_profile_status" TO "is_profile_completed"`);
    }

}
