import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1765380524880 implements MigrationInterface {
  name = 'Migration1765380524880';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_d42d76df6295ab59f8b81cb1bee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ALTER COLUMN "diet_type_id" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_d42d76df6295ab59f8b81cb1bee" FOREIGN KEY ("diet_type_id") REFERENCES "utopia_platform"."accommodation_diet_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" DROP CONSTRAINT "FK_d42d76df6295ab59f8b81cb1bee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ALTER COLUMN "diet_type_id" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."accommodations" ADD CONSTRAINT "FK_d42d76df6295ab59f8b81cb1bee" FOREIGN KEY ("diet_type_id") REFERENCES "utopia_platform"."accommodation_diet_types"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
