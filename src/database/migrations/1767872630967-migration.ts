import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1767872630967 implements MigrationInterface {
    name = 'Migration1767872630967'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_videos" RENAME COLUMN "media_url" TO "video_url"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."institute_branch_videos" RENAME COLUMN "video_url" TO "media_url"`);
    }

}
