import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1757933866409 implements MigrationInterface {
  name = 'Migration1757933866409';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP CONSTRAINT "FK_22f33e3768c0dae15aac6d3e7c1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "createdDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "updatedDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "deletedDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "createdDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "updatedDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "deletedDate"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "ownerName"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "ownerId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "created_date" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "updated_date" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "deleted_date" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "created_date" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "updated_date" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "deleted_date" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "owner_name" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "owner_id" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD CONSTRAINT "FK_7718a73c2525709f64cd3b170b0" FOREIGN KEY ("owner_id") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP CONSTRAINT "FK_7718a73c2525709f64cd3b170b0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "owner_id"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "owner_name"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "deleted_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "updated_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP COLUMN "created_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "deleted_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "updated_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" DROP COLUMN "created_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "ownerId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "ownerName" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "deletedDate" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "updatedDate" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD "createdDate" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "deletedDate" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "updatedDate" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."users" ADD "createdDate" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD CONSTRAINT "FK_22f33e3768c0dae15aac6d3e7c1" FOREIGN KEY ("ownerId") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
