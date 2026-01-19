import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1767557764370 implements MigrationInterface {
  name = 'Migration1767557764370';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // await queryRunner.query(
    //   `DROP TYPE "utopia_platform"."asset-type_name_enum"`,
    // );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."asset-type_name_enum" AS ENUM('avatar', 'institute', 'package')`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."asset-type" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" "utopia_platform"."asset-type_name_enum" NOT NULL, CONSTRAINT "PK_71cc0f907588c691ab3d31c8c2b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."assets" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "provider_identifier" character varying NOT NULL, "name" character varying NOT NULL, "size" character varying NOT NULL, "file_path" character varying NOT NULL, "url" character varying NOT NULL, "file_type" character varying NOT NULL, "type_id" uuid NOT NULL, "user_id" uuid, CONSTRAINT "PK_da96729a8b113377cfb6a62439c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."profiles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "phone" character varying, "email" character varying, "legal_name" character varying, "nationality" character varying, "age" character varying, "bio" character varying, "country" character varying, "city" character varying, "address" character varying, "avatar_url" character varying, "avatar_id" uuid, "user_id" uuid, CONSTRAINT "REL_9e432b7df0d182f8d292902d1a" UNIQUE ("user_id"), CONSTRAINT "PK_8e520eb4da7dc01d0e190447c8e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."pending_users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "identifier" character varying NOT NULL, "type" character varying NOT NULL, "role" character varying NOT NULL DEFAULT 'USER', CONSTRAINT "PK_4dcd5954b4aecb4d483a5c7e7d8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."otps_purpose_enum" AS ENUM('account_registration', 'password_reset', 'login')`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."otps" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "purpose" "utopia_platform"."otps_purpose_enum" NOT NULL, "otp_code" character varying NOT NULL, "expires_at" TIMESTAMP NOT NULL, "is_verified" boolean NOT NULL DEFAULT false, "pending_user_id" uuid, "user_id" uuid, CONSTRAINT "CHK_b5d3650fbf224d9404d08f03a2" CHECK ("pending_user_id" IS NOT NULL OR "user_id" IS NOT NULL), CONSTRAINT "PK_91fef5ed60605b854a2115d2410" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."ib_one_time_fee_type_code_enum" AS ENUM('REGISTRATION', 'BOOK', 'ACCOMMODATION_PLACEMENT')`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_one_time_fee_type" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "code" "utopia_platform"."ib_one_time_fee_type_code_enum" NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "UQ_8d86730871cdf79b1c4b3ac4600" UNIQUE ("code"), CONSTRAINT "PK_5623e092b25da1eae8fdd233100" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_ONE_TIME_FEE_TYPE" ON "utopia_platform"."ib_one_time_fee_type" ("name") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_one_time_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "visibility" boolean NOT NULL DEFAULT true, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_509086ab3b2c460de831387f6c3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."currencies" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "symbol" character varying NOT NULL, "is_enabled" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_d528c54860c4182db13548e08c4" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_Sessional_Type_Entity" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, CONSTRAINT "PK_9b28ce45d9d23638490fbd8de23" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_SESSIONAL_TYPE" ON "utopia_platform"."ib_Sessional_Type_Entity" ("name") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_sessional_fee" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "visibility" boolean NOT NULL DEFAULT true, "start_date" TIMESTAMP NOT NULL DEFAULT now(), "end_date" TIMESTAMP NOT NULL DEFAULT now(), "currency_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, "type_id" uuid, CONSTRAINT "PK_85893d03ab8e8a5129db77e0cff" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "unique_type_institute_branch_active" ON "utopia_platform"."ib_sessional_fee" ("type_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."institutes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "website" character varying NOT NULL, "email" character varying, "logo_url" character varying, "visibility" boolean NOT NULL DEFAULT true, "type" character varying NOT NULL, "uni_phone" character varying NOT NULL, "owner_id" uuid, CONSTRAINT "UQ_a964f46a0e47760b951a468a8dc" UNIQUE ("name"), CONSTRAINT "PK_96d2373e91ae5841128f8eb3b42" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."timezones" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "zone_name" character varying(100) NOT NULL, "gmt_offset" integer NOT NULL, "gmt_offset_name" character varying(20) NOT NULL, "abbreviation" character varying(10) NOT NULL, "tz_name" character varying(100) NOT NULL, "country_id" uuid, CONSTRAINT "PK_589871db156cc7f92942334ab7e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."countries" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying(100) NOT NULL, "name_ar" character varying(100) NOT NULL, "name_lower_case" character varying(100), "iso_code" character varying(2) NOT NULL, "flag" character varying(10), "phone_code" character varying(10), "currency" character varying(10), "latitude" numeric(10,8), "longitude" numeric(11,8), "is_allowed" boolean NOT NULL DEFAULT false, CONSTRAINT "UQ_31d60a54633e88225b40081e187" UNIQUE ("iso_code"), CONSTRAINT "PK_b2d7006793e8697ab3ae2deff18" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."states" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying, "name_ar" character varying, "iso_code" character varying NOT NULL, "latitude" character varying NOT NULL, "longitude" character varying NOT NULL, "country_id" uuid, CONSTRAINT "PK_09ab30ca0975c02656483265f4f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."cities" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "latitude" character varying NOT NULL, "longitude" character varying NOT NULL, "is_enabled" boolean NOT NULL DEFAULT true, "state_id" uuid, "country_id" uuid, CONSTRAINT "PK_4762ffb6e5d198cfec5606bc11e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."institute_branches" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "website" character varying, "emails" text array, "phone" character varying, "christmas_week_count" integer, "visibility" boolean NOT NULL DEFAULT true, "city_id" uuid NOT NULL, "institute_id" uuid NOT NULL, CONSTRAINT "PK_62a3c3afaf23a7dcb6bb530310b" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, "is_default" boolean NOT NULL DEFAULT false, "sort_number" integer NOT NULL DEFAULT '1', "icon_url" character varying, "unique_key" character varying, CONSTRAINT "UQ_251b333a524eaa7cae35f177516" UNIQUE ("name"), CONSTRAINT "PK_9b09f2b9ad0f54187bf128002f1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_room_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, "is_default" boolean NOT NULL DEFAULT false, "sort_number" integer NOT NULL DEFAULT '1', "icon_url" character varying, CONSTRAINT "UQ_20050aad6878cbba12546f0ba63" UNIQUE ("name"), CONSTRAINT "PK_79333880b5fb236dd36bf4175a8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_bathroom_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, "is_default" boolean NOT NULL DEFAULT false, "sort_number" integer NOT NULL DEFAULT '1', "icon_url" character varying, CONSTRAINT "UQ_acd9e58ee39f181974ffaf12ec3" UNIQUE ("name"), CONSTRAINT "PK_885376fc953da0e9e0244e6b295" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_diet_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, "is_default" boolean NOT NULL DEFAULT false, "sort_number" integer NOT NULL DEFAULT '1', "icon_url" character varying, CONSTRAINT "UQ_b3bcc889e53bdae5efba3b5ef1f" UNIQUE ("name"), CONSTRAINT "PK_591594421d9c4bdcf433983b975" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "from_weeks" integer NOT NULL, "to_weeks" integer NOT NULL, "currency_id" uuid NOT NULL, "accommodation_id" uuid NOT NULL, CONSTRAINT "PK_2128d51586e5b2c8d93c7cd8070" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_deposit_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "currency_id" uuid NOT NULL, CONSTRAINT "PK_4591eef3e75621a85ce9d4c0747" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodation_underAge_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "amount" numeric(10,2) NOT NULL, "currency_id" uuid NOT NULL, CONSTRAINT "PK_4d2ac46c76b694e389aa0ff61b6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."accommodations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "visibility" boolean NOT NULL DEFAULT true, "accommodation_type_id" uuid NOT NULL, "room_type_id" uuid NOT NULL, "bathroom_type_id" uuid NOT NULL, "diet_type_id" uuid NOT NULL, "deposit_fee_id" uuid, "under_age_supplement_fee_id" uuid, "institute_branch_id" uuid NOT NULL, CONSTRAINT "REL_d2ca6532091721e190ff31ce71" UNIQUE ("deposit_fee_id"), CONSTRAINT "REL_b1aef8ffdabc1761b564c4bf97" UNIQUE ("under_age_supplement_fee_id"), CONSTRAINT "PK_a422a200297f93cd5ac87d049e8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_ACCOMMODATION" ON "utopia_platform"."accommodations" ("accommodation_type_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."category" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, "owner_id" uuid, CONSTRAINT "PK_9c4e4a89e3674fc9f382d733f03" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_CATEGORY_NAME" ON "utopia_platform"."category" ("name") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."applications_status_enum" AS ENUM('NOT_COMPLETED', 'PENDING', 'PROCESSING', 'CANCELED', 'DEAL')`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."applications" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "user_legal_name" character varying NOT NULL, "user_email" character varying NOT NULL, "user_phone" character varying NOT NULL, "age" integer NOT NULL, "nationality" character varying NOT NULL, "destination_country" character varying NOT NULL, "destination_city" character varying NOT NULL, "course_duration" character varying NOT NULL, "status" "utopia_platform"."applications_status_enum" NOT NULL DEFAULT 'PENDING', "sub_category_id" uuid NOT NULL, "owner_id" uuid, CONSTRAINT "PK_938c0a27255637bde919591888f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."sub_categories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, "visibility" boolean NOT NULL DEFAULT true, "icon_url" character varying, "category_id" uuid NOT NULL, "owner_id" uuid, CONSTRAINT "UQ_8c775c80f1ab54eb9a211ef0b2d" UNIQUE ("name"), CONSTRAINT "UQ_7575849c05d177360c33a1a447b" UNIQUE ("name_ar"), CONSTRAINT "PK_f319b046685c0e07287e76c5ab1" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."course_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying, "name_ar" character varying, "from_weeks" integer NOT NULL, "to_weeks" integer NOT NULL, "amount" numeric(10,2) NOT NULL, "currency_id" uuid NOT NULL, "course_id" uuid NOT NULL, CONSTRAINT "PK_0a9521d14ff5a2f911336c079f8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."courses" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "description" character varying, "description_ar" character varying, "visibility" boolean NOT NULL DEFAULT true, "hours_per_week" integer NOT NULL, "lessons_per_week" integer NOT NULL, "starting_date" TIMESTAMP NOT NULL, "ending_date" TIMESTAMP NOT NULL, "minimum_age" integer NOT NULL, "sub_category_id" uuid, "institute_branch_id" uuid, CONSTRAINT "PK_3f70a487cc718ad8eda4e6d58c9" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_travel_insurance" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "description" character varying NOT NULL, "description_ar" character varying NOT NULL, "visibility" boolean NOT NULL DEFAULT true, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_584423bb75e05f9656ae1dbeea0" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_TRAVEL_INSURANCE" ON "utopia_platform"."ib_travel_insurance" ("institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_travel_insurance_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "from_weeks" integer NOT NULL, "to_weeks" integer NOT NULL, "amount" numeric(10,2) NOT NULL, "currency_id" uuid NOT NULL, "travel_insurance_id" uuid NOT NULL, CONSTRAINT "PK_99b28a317a574f0d3da7a10359e" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."ib_airport_transfer_fee_type_code_enum" AS ENUM('ARRIVAL', 'DEPARTURE', 'ARRIVAL_DEPARTURE')`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_airport_transfer_fee_type" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "code" "utopia_platform"."ib_airport_transfer_fee_type_code_enum" NOT NULL, "name_ar" character varying, "description" character varying, "description_ar" character varying, "icon_url" character varying, "sort_number" integer DEFAULT '1', CONSTRAINT "UQ_3d7ae8d4478604a5a9702e5b9e3" UNIQUE ("code"), CONSTRAINT "PK_4ce60dd99ca65e5231078f66a10" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."airport" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "name_ar" character varying, "visibility" boolean NOT NULL DEFAULT true, "city_id" uuid NOT NULL, CONSTRAINT "PK_ea1ecba8dec9bee0cb60194e788" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_airport_transfer_fee" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "visibility" boolean NOT NULL DEFAULT true, "amount" numeric(10,2) NOT NULL, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "airport_id" uuid NOT NULL, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_032a1d6cd4704b2726f6270ddd6" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_AIRPORT_FEE" ON "utopia_platform"."ib_airport_transfer_fee" ("type_id", "airport_id", "institute_branch_id") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."package_duration" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "name" character varying NOT NULL, "from_week" integer NOT NULL, "to_week" integer NOT NULL, "visibility" boolean NOT NULL DEFAULT true, CONSTRAINT "PK_c68ac45117e56322f8833af405a" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."package_duration_map" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "package_id" uuid NOT NULL, "duration_id" uuid NOT NULL, "course_fee_id" uuid NOT NULL, CONSTRAINT "PK_3d1a2b934e66b2712e9db85821c" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_PACKAGE_DURATION_MAP" ON "utopia_platform"."package_duration_map" ("package_id", "duration_id") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."packages" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "visibility" boolean NOT NULL DEFAULT true, "course_id" uuid NOT NULL, "accommodation_id" uuid, "travel_insurance_fee_id" uuid, "airport_fee_id" uuid, CONSTRAINT "PK_020801f620e21f943ead9311c98" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."favorites" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "user_id" uuid, "package_id" uuid, CONSTRAINT "PK_890818d27523748dd36a4d1bdc8" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_UNIQUE_FAVORITES" ON "utopia_platform"."favorites" ("user_id", "package_id") WHERE "deleted_date" IS NULL`,
    );
    await queryRunner.query(
      `CREATE TYPE "utopia_platform"."users_type_enum" AS ENUM('Email', 'Phone')`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "identifier" character varying NOT NULL, "type" "utopia_platform"."users_type_enum" NOT NULL, "role" character varying NOT NULL DEFAULT 'USER', "password" character varying NOT NULL, CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."forms" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "full_name" character varying NOT NULL, "phone" character varying NOT NULL, "is_pushed_to_crm" boolean NOT NULL, "nationality_id" uuid NOT NULL, "admission_id" uuid NOT NULL, CONSTRAINT "PK_ba062fd30b06814a60756f233da" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."durations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "from_weeks" integer NOT NULL, "to_weeks" integer NOT NULL, CONSTRAINT "PK_38e47ad542ac922ff078dcc96bc" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."stories" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "review" character varying NOT NULL, "review_ar" character varying NOT NULL, "score" integer NOT NULL, "visible" boolean NOT NULL DEFAULT false, "user_id" uuid NOT NULL, CONSTRAINT "PK_bb6f880b260ed96c452b32a39f0" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."ib_discount" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "percentage" integer NOT NULL, "start_date" TIMESTAMP NOT NULL, "end_date" TIMESTAMP NOT NULL, "visibility" boolean NOT NULL DEFAULT true, "institute_branch_id" uuid NOT NULL, CONSTRAINT "PK_14fdb4c90d21874711212374b20" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."package_builders" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "course_id" uuid NOT NULL, "user_id" uuid NOT NULL, "accommodation_id" uuid, "travel_insurance_fee_id" uuid, "airport_fee_id" uuid, CONSTRAINT "PK_068a53191148000332dd2a30803" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD CONSTRAINT "FK_7126d40b8466efb8375216d6d02" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."asset-type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" ADD CONSTRAINT "FK_95e68ec694262926f1af7176a1e" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_768e6771e0ced8d2993a088b2f3" FOREIGN KEY ("avatar_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" ADD CONSTRAINT "FK_9e432b7df0d182f8d292902d1a2" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6" FOREIGN KEY ("pending_user_id") REFERENCES "utopia_platform"."pending_users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_3938bb24b38ad395af30230bded" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" ADD CONSTRAINT "FK_fc3e0c10b56f76bdb0fda9251fb" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_one_time_fee_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" ADD CONSTRAINT "FK_5d22bc149bf96980ccc51a1c0f5" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" ADD CONSTRAINT "FK_6c8e3c3025fd2a4a33eac4dbfc3" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" ADD CONSTRAINT "FK_590abf9779c4a2f0830b73ebbbe" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" ADD CONSTRAINT "FK_f0a95fea9bb0672f2943c33e539" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" ADD CONSTRAINT "FK_fdb999be9edbfef87debb3c102d" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_Sessional_Type_Entity"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD CONSTRAINT "FK_7718a73c2525709f64cd3b170b0" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."timezones" ADD CONSTRAINT "FK_48602d5df86dc8f80667d256351" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."states" ADD CONSTRAINT "FK_f3bbd0bc19bb6d8a887add08461" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD CONSTRAINT "FK_1229b56aa12cae674b824fccd13" FOREIGN KEY ("state_id") REFERENCES "utopia_platform"."states"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b" FOREIGN KEY ("country_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_d37414f6506d7607fd47d78c05c" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" ADD CONSTRAINT "FK_014009c868b257518040db7f2d4" FOREIGN KEY ("institute_id") REFERENCES "utopia_platform"."institutes"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_fees" ADD CONSTRAINT "FK_f9d8938f5a91daa44408e9501f7" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_deposit_fees" ADD CONSTRAINT "FK_d83eabd4b10e6384119e772750b" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_underAge_fees" ADD CONSTRAINT "FK_3429e94397f83497a50c74806ab" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_30bd119445900ba68712dd5ed06" FOREIGN KEY ("accommodation_type_id") REFERENCES "utopia_platform"."accommodation_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_1fcd5b2667665d9cd50dd28b1e0" FOREIGN KEY ("room_type_id") REFERENCES "utopia_platform"."accommodation_room_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_f22fdd30eaa14d090bcaa9f9217" FOREIGN KEY ("bathroom_type_id") REFERENCES "utopia_platform"."accommodation_bathroom_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_d42d76df6295ab59f8b81cb1bee" FOREIGN KEY ("diet_type_id") REFERENCES "utopia_platform"."accommodation_diet_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_d2ca6532091721e190ff31ce713" FOREIGN KEY ("deposit_fee_id") REFERENCES "utopia_platform"."accommodation_deposit_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_b1aef8ffdabc1761b564c4bf975" FOREIGN KEY ("under_age_supplement_fee_id") REFERENCES "utopia_platform"."accommodation_underAge_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_a2a96f070450cb62e0ea2016427" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."category" ADD CONSTRAINT "FK_730c49ae7771b10f9b2f45cc9db" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."applications" ADD CONSTRAINT "FK_d5f569ca9d2ce47031177573e0d" FOREIGN KEY ("sub_category_id") REFERENCES "utopia_platform"."sub_categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."applications" ADD CONSTRAINT "FK_e57508958bf92b9d9d25231b5e8" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" ADD CONSTRAINT "FK_7a424f07f46010d3441442f7764" FOREIGN KEY ("category_id") REFERENCES "utopia_platform"."category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" ADD CONSTRAINT "FK_96dca7631126a851f5db86255f1" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD CONSTRAINT "FK_dbc98bd5bb8c50745810ff509bb" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" ADD CONSTRAINT "FK_59cc0be417583fe4ade43a25892" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_2b137ebe387f745917904944816" FOREIGN KEY ("sub_category_id") REFERENCES "utopia_platform"."sub_categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" ADD CONSTRAINT "FK_b43b964f1d0b32a869050f339c3" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" ADD CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" ADD CONSTRAINT "FK_37247650fed08da43486c7fab77" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" ADD CONSTRAINT "FK_447991521e0f9cea125cf42baa5" FOREIGN KEY ("travel_insurance_id") REFERENCES "utopia_platform"."ib_travel_insurance"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."airport" ADD CONSTRAINT "FK_8dd342028aac7d008d0eaec57ee" FOREIGN KEY ("city_id") REFERENCES "utopia_platform"."cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "FK_4ce60dd99ca65e5231078f66a10" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "FK_81ccffeea0a4e7510246fd9a3ce" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "FK_53ee887cd9ce93325e24cd6058d" FOREIGN KEY ("airport_id") REFERENCES "utopia_platform"."airport"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" ADD CONSTRAINT "FK_5aa7d60c74e98881a679bceb31f" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_map" ADD CONSTRAINT "FK_459d8d022f653636062da59affd" FOREIGN KEY ("package_id") REFERENCES "utopia_platform"."packages"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_map" ADD CONSTRAINT "FK_a6e62c25c01e654b2d929e9e84b" FOREIGN KEY ("duration_id") REFERENCES "utopia_platform"."package_duration"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_map" ADD CONSTRAINT "FK_9e6cf7af77df18896905c9585ae" FOREIGN KEY ("course_fee_id") REFERENCES "utopia_platform"."course_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_d87f89309fde9d56cb4db9bfbcf" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_c74a873f700cfd395dea60c6b13" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_494173b2155a462499cce9602a2" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" ADD CONSTRAINT "FK_84f050e0f9b1fb369e5f4d8735f" FOREIGN KEY ("airport_fee_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."favorites" ADD CONSTRAINT "FK_35a6b05ee3b624d0de01ee50593" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."favorites" ADD CONSTRAINT "FK_e09605aae827be388f81bd068dc" FOREIGN KEY ("package_id") REFERENCES "utopia_platform"."packages"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD CONSTRAINT "FK_0febe29bfe0d79fd617d29afa46" FOREIGN KEY ("nationality_id") REFERENCES "utopia_platform"."countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" ADD CONSTRAINT "FK_a052b3679581ee5f8c1f0ca2656" FOREIGN KEY ("admission_id") REFERENCES "utopia_platform"."category"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD CONSTRAINT "FK_ab4ee230faf536e7c5aee12f4ea" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_discount" ADD CONSTRAINT "FK_915876d9835ae5eb82c8394852e" FOREIGN KEY ("institute_branch_id") REFERENCES "utopia_platform"."institute_branches"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_16ca7d29f99689d80b30ea4eb9e" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_6681c065aeab258dde590f37724" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_1943b04990f57a98c48179f78cb" FOREIGN KEY ("accommodation_id") REFERENCES "utopia_platform"."accommodations"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_b64ae35372d7a1c63c7db00b672" FOREIGN KEY ("travel_insurance_fee_id") REFERENCES "utopia_platform"."ib_travel_insurance_fees"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" ADD CONSTRAINT "FK_d165a8a964afb17e9b5e1b3ff02" FOREIGN KEY ("airport_fee_id") REFERENCES "utopia_platform"."ib_airport_transfer_fee"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_d165a8a964afb17e9b5e1b3ff02"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_b64ae35372d7a1c63c7db00b672"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_1943b04990f57a98c48179f78cb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_6681c065aeab258dde590f37724"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_builders" DROP CONSTRAINT "FK_16ca7d29f99689d80b30ea4eb9e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_discount" DROP CONSTRAINT "FK_915876d9835ae5eb82c8394852e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP CONSTRAINT "FK_ab4ee230faf536e7c5aee12f4ea"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP CONSTRAINT "FK_a052b3679581ee5f8c1f0ca2656"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."forms" DROP CONSTRAINT "FK_0febe29bfe0d79fd617d29afa46"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."favorites" DROP CONSTRAINT "FK_e09605aae827be388f81bd068dc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."favorites" DROP CONSTRAINT "FK_35a6b05ee3b624d0de01ee50593"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_84f050e0f9b1fb369e5f4d8735f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_494173b2155a462499cce9602a2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_c74a873f700cfd395dea60c6b13"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."packages" DROP CONSTRAINT "FK_d87f89309fde9d56cb4db9bfbcf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_map" DROP CONSTRAINT "FK_9e6cf7af77df18896905c9585ae"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_map" DROP CONSTRAINT "FK_a6e62c25c01e654b2d929e9e84b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."package_duration_map" DROP CONSTRAINT "FK_459d8d022f653636062da59affd"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "FK_5aa7d60c74e98881a679bceb31f"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "FK_53ee887cd9ce93325e24cd6058d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "FK_81ccffeea0a4e7510246fd9a3ce"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_airport_transfer_fee" DROP CONSTRAINT "FK_4ce60dd99ca65e5231078f66a10"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."airport" DROP CONSTRAINT "FK_8dd342028aac7d008d0eaec57ee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" DROP CONSTRAINT "FK_447991521e0f9cea125cf42baa5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance_fees" DROP CONSTRAINT "FK_37247650fed08da43486c7fab77"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_travel_insurance" DROP CONSTRAINT "FK_96c8b8d3f92f4ebfdefd2294709"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_b43b964f1d0b32a869050f339c3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."courses" DROP CONSTRAINT "FK_2b137ebe387f745917904944816"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP CONSTRAINT "FK_59cc0be417583fe4ade43a25892"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fees" DROP CONSTRAINT "FK_dbc98bd5bb8c50745810ff509bb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" DROP CONSTRAINT "FK_96dca7631126a851f5db86255f1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."sub_categories" DROP CONSTRAINT "FK_7a424f07f46010d3441442f7764"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."applications" DROP CONSTRAINT "FK_e57508958bf92b9d9d25231b5e8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."applications" DROP CONSTRAINT "FK_d5f569ca9d2ce47031177573e0d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."category" DROP CONSTRAINT "FK_730c49ae7771b10f9b2f45cc9db"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_a2a96f070450cb62e0ea2016427"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_b1aef8ffdabc1761b564c4bf975"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_d2ca6532091721e190ff31ce713"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_d42d76df6295ab59f8b81cb1bee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_f22fdd30eaa14d090bcaa9f9217"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_1fcd5b2667665d9cd50dd28b1e0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_30bd119445900ba68712dd5ed06"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_underAge_fees" DROP CONSTRAINT "FK_3429e94397f83497a50c74806ab"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_deposit_fees" DROP CONSTRAINT "FK_d83eabd4b10e6384119e772750b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_f9d8938f5a91daa44408e9501f7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodation_fees" DROP CONSTRAINT "FK_cab3ebb78d354cece2ab3a40fb9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_014009c868b257518040db7f2d4"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institute_branches" DROP CONSTRAINT "FK_d37414f6506d7607fd47d78c05c"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP CONSTRAINT "FK_1229b56aa12cae674b824fccd13"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."states" DROP CONSTRAINT "FK_f3bbd0bc19bb6d8a887add08461"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."timezones" DROP CONSTRAINT "FK_48602d5df86dc8f80667d256351"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP CONSTRAINT "FK_7718a73c2525709f64cd3b170b0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" DROP CONSTRAINT "FK_fdb999be9edbfef87debb3c102d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" DROP CONSTRAINT "FK_f0a95fea9bb0672f2943c33e539"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_sessional_fee" DROP CONSTRAINT "FK_590abf9779c4a2f0830b73ebbbe"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" DROP CONSTRAINT "FK_6c8e3c3025fd2a4a33eac4dbfc3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" DROP CONSTRAINT "FK_5d22bc149bf96980ccc51a1c0f5"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."ib_one_time_fees" DROP CONSTRAINT "FK_fc3e0c10b56f76bdb0fda9251fb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_3938bb24b38ad395af30230bded"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_9e432b7df0d182f8d292902d1a2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."profiles" DROP CONSTRAINT "FK_768e6771e0ced8d2993a088b2f3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP CONSTRAINT "FK_95e68ec694262926f1af7176a1e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."assets" DROP CONSTRAINT "FK_7126d40b8466efb8375216d6d02"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."package_builders"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."ib_discount"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."stories"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."durations"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."forms"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."users"`);
    await queryRunner.query(`DROP TYPE "utopia_platform"."users_type_enum"`);
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_FAVORITES"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."favorites"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."packages"`);
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_PACKAGE_DURATION_MAP"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."package_duration_map"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."package_duration"`);
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_AIRPORT_FEE"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."ib_airport_transfer_fee"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."airport"`);
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."ib_airport_transfer_fee_type"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."ib_airport_transfer_fee_type_code_enum"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."ib_travel_insurance_fees"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_TRAVEL_INSURANCE"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."ib_travel_insurance"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."courses"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."course_fees"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."sub_categories"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."applications"`);
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."applications_status_enum"`,
    );
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_CATEGORY_NAME"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."category"`);
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_ACCOMMODATION"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."accommodations"`);
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_underAge_fees"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_deposit_fees"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_fees"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_diet_types"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_bathroom_types"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_room_types"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."accommodation_types"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."institute_branches"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."cities"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."states"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."countries"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."timezones"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."institutes"`);
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."unique_type_institute_branch_active"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."ib_sessional_fee"`);
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_SESSIONAL_TYPE"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."ib_Sessional_Type_Entity"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."currencies"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."ib_one_time_fees"`);
    await queryRunner.query(
      `DROP INDEX "utopia_platform"."IDX_UNIQUE_ONE_TIME_FEE_TYPE"`,
    );
    await queryRunner.query(
      `DROP TABLE "utopia_platform"."ib_one_time_fee_type"`,
    );
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."ib_one_time_fee_type_code_enum"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."otps"`);
    await queryRunner.query(`DROP TYPE "utopia_platform"."otps_purpose_enum"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."pending_users"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."profiles"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."assets"`);
    await queryRunner.query(`DROP TABLE "utopia_platform"."asset-type"`);
    await queryRunner.query(
      `DROP TYPE "utopia_platform"."asset-type_name_enum"`,
    );
  }
}
