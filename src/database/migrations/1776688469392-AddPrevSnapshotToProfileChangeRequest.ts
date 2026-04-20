import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPrevSnapshotToProfileChangeRequest1776688469392 implements MigrationInterface {
    name = 'AddPrevSnapshotToProfileChangeRequest1776688469392'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_requests" ADD "prev_snap_shot" jsonb`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."profile_change_requests" DROP COLUMN "prev_snap_shot"`);
    }

}
