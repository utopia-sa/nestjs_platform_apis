import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765874618108 implements MigrationInterface {
  name = 'Migration1765874618108';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."course_fixed_fees" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "type_id" uuid NOT NULL, "currency_id" uuid NOT NULL, "course_id" uuid NOT NULL, CONSTRAINT "UQ_807823b8ef7c8a2ccdb04c6fbf1" UNIQUE ("course_id", "type_id"), CONSTRAINT "PK_ce1b9487e47d61ad248ffc440fb" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fixed_fees" ADD CONSTRAINT "FK_62b6228c423b34e2a5ecd3074a4" FOREIGN KEY ("type_id") REFERENCES "utopia_platform"."course_fixed_fee_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fixed_fees" ADD CONSTRAINT "FK_09bd3b7c56272c14f4672699800" FOREIGN KEY ("currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fixed_fees" ADD CONSTRAINT "FK_f3fe3cb167bcefa90601d0747a9" FOREIGN KEY ("course_id") REFERENCES "utopia_platform"."courses"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fixed_fees" DROP CONSTRAINT "FK_f3fe3cb167bcefa90601d0747a9"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fixed_fees" DROP CONSTRAINT "FK_09bd3b7c56272c14f4672699800"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."course_fixed_fees" DROP CONSTRAINT "FK_62b6228c423b34e2a5ecd3074a4"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."course_fixed_fees"`);
  }
}
