// import { MigrationInterface, QueryRunner } from 'typeorm';

// export class Migration1765811364325 implements MigrationInterface {
//   name = 'Migration1765811364325';

//   public async up(queryRunner: QueryRunner): Promise<void> {
//     await queryRunner.query(
//       `CREATE TABLE "utopia_platform"."course_supplement_fee_types" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP,
//       "name" character varying NOT NULL, "name_ar" character varying NOT NULL, "description" character varying, "description_ar" character varying, CONSTRAINT "UQ_34110cc70cb949c6152c26e0dda" UNIQUE ("name"), CONSTRAINT "UQ_6bb1c8516e631f543aed13c0520" UNIQUE ("name_ar"), CONSTRAINT "PK_f8b6612d1c2bb60f62636840451" PRIMARY KEY ("id"))`,
//     );
//   }

//   public async down(queryRunner: QueryRunner): Promise<void> {
//     await queryRunner.query(
//       `DROP TABLE "utopia_platform"."course_supplement_fee_types"`,
//     );
//   }
// }
