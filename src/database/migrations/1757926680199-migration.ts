import { MigrationInterface, QueryRunner } from 'typeorm';

export class Migration1757926680199 implements MigrationInterface {
  name = 'Migration1757926680199';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "utopia_platform"."institutes" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdDate" TIMESTAMP NOT NULL DEFAULT now(), "updatedDate" TIMESTAMP NOT NULL DEFAULT now(), "deletedDate" TIMESTAMP, "name" character varying NOT NULL, "website" character varying NOT NULL, "type" character varying NOT NULL, "ownerName" character varying NOT NULL, "ownerId" uuid, CONSTRAINT "PK_96d2373e91ae5841128f8eb3b42" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" ADD CONSTRAINT "FK_22f33e3768c0dae15aac6d3e7c1" FOREIGN KEY ("ownerId") REFERENCES "utopia_platform"."users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "utopia_platform"."institutes" DROP CONSTRAINT "FK_22f33e3768c0dae15aac6d3e7c1"`,
    );
    await queryRunner.query(`DROP TABLE "utopia_platform"."institutes"`);
  }
}
