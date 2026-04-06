import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1774945664107 implements MigrationInterface {
  name = 'Migration1774945664107';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "composite_key" SET NOT NULL`,
    );
    const rightCompositeKey = await queryRunner.query(
      `SELECT id FROM "utopia_platform"."cities" WHERE composite_key = 'australia_perth' and is_enabled = false`,
    );

    const wrongCompositeKey = await queryRunner.query(
      `SELECT id FROM "utopia_platform"."cities" WHERE composite_key = 'australia_perth' and is_enabled = true`,
    );

    // console.log(wrongCompositeKey);

    await queryRunner.query(
      `UPDATE "utopia_platform"."airport" SET "city_id" = '${rightCompositeKey[0].id}' WHERE city_id = '${wrongCompositeKey[0].id}'`,
    );

    await queryRunner.query(
      `UPDATE "utopia_platform"."institute_branches" SET "city_id" = '${rightCompositeKey[0].id}' WHERE city_id = '${wrongCompositeKey[0].id}'`,
    );

    if (wrongCompositeKey.length > 0) {
      await queryRunner.query(
        `DELETE FROM "utopia_platform"."cities" WHERE id = '${wrongCompositeKey[0].id}'`,
      );
    }
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ADD CONSTRAINT "UQ_2e1d2772163f4e0da3db1214b01" UNIQUE ("composite_key")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" DROP CONSTRAINT "UQ_2e1d2772163f4e0da3db1214b01"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."cities" ALTER COLUMN "composite_key" DROP NOT NULL`,
    );
  }
}
