import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1761742285482 implements MigrationInterface {
  name = 'Migration1761742285482';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`truncate "utopia_platform"."stories"`);
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP CONSTRAINT "FK_b5cd4c99d96b8503b198a9b3e96"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP COLUMN "avatar_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD "visible" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD "user_id" uuid NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ALTER COLUMN "avatar_url" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD CONSTRAINT "FK_ab4ee230faf536e7c5aee12f4ea" FOREIGN KEY ("user_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP CONSTRAINT "FK_ab4ee230faf536e7c5aee12f4ea"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ALTER COLUMN "avatar_url" DROP NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP COLUMN "user_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" DROP COLUMN "visible"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD "avatar_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."stories" ADD CONSTRAINT "FK_b5cd4c99d96b8503b198a9b3e96" FOREIGN KEY ("avatar_id") REFERENCES "utopia_platform"."assets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
