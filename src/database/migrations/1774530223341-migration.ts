import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1774530223341 implements MigrationInterface {
    name = 'Migration1774530223341'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" DROP CONSTRAINT "FK_1516f366a6cddf1e4cb491aab18"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" DROP CONSTRAINT "CHK_b5d3650fbf224d9404d08f03a2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" DROP COLUMN "pending_user_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" DROP CONSTRAINT "REL_1516f366a6cddf1e4cb491aab1"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" DROP COLUMN "pending_user_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" ADD "identifier" character varying`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."otps_platform_enum" AS ENUM('B2B', 'B2C')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" ADD "platform" "utopia_platform"."otps_platform_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "is_active" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD "platform_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" ADD "identifier" character varying NOT NULL`);
        await queryRunner.query(`CREATE TYPE "utopia_platform"."invite_tokens_platform_enum" AS ENUM('B2B', 'B2C')`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" ADD "platform" "utopia_platform"."invite_tokens_platform_enum" NOT NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_UNIQUE_IDENTIFIER_PLATFORM" ON "utopia_platform"."users" ("identifier", "platform_id") WHERE deleted_date IS NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" ADD CONSTRAINT "FK_d4fee3e7c428f256470c8a181cd" FOREIGN KEY ("platform_id") REFERENCES "utopia_platform"."platforms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP CONSTRAINT "FK_d4fee3e7c428f256470c8a181cd"`);
        await queryRunner.query(`DROP INDEX "utopia_platform"."IDX_UNIQUE_IDENTIFIER_PLATFORM"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" DROP COLUMN "platform"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."invite_tokens_platform_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" DROP COLUMN "identifier"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "platform_id"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."users" DROP COLUMN "is_active"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" DROP COLUMN "platform"`);
        await queryRunner.query(`DROP TYPE "utopia_platform"."otps_platform_enum"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" DROP COLUMN "identifier"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" ADD "pending_user_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" ADD CONSTRAINT "REL_1516f366a6cddf1e4cb491aab1" UNIQUE ("pending_user_id")`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" ADD "pending_user_id" uuid`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "CHK_b5d3650fbf224d9404d08f03a2" CHECK (((pending_user_id IS NOT NULL) OR (user_id IS NOT NULL)))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."invite_tokens" ADD CONSTRAINT "FK_1516f366a6cddf1e4cb491aab18" FOREIGN KEY ("pending_user_id") REFERENCES "utopia_platform"."pending_users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."otps" ADD CONSTRAINT "FK_d9d1ce6c3d23f1b528a65eb87c6" FOREIGN KEY ("pending_user_id") REFERENCES "utopia_platform"."pending_users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
