import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateUserRolesDefault1774351644660 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            UPDATE "utopia_platform"."users" 
            SET "role_id" = (SELECT "id" FROM "utopia_platform"."user_roles" WHERE "name" = 'USER' LIMIT 1)
            WHERE "role_id" IS NULL
        `);
        await queryRunner.query(`
            UPDATE "utopia_platform"."pending_users" 
            SET "role_id" = (SELECT "id" FROM "utopia_platform"."user_roles" WHERE "name" = 'USER' LIMIT 1)
            WHERE "role_id" IS NULL
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`UPDATE "utopia_platform"."users" SET "role_id" = NULL WHERE "role_id" = (SELECT "id" FROM "utopia_platform"."user_roles" WHERE "name" = 'USER' LIMIT 1)`);
        await queryRunner.query(`UPDATE "utopia_platform"."pending_users" SET "role_id" = NULL WHERE "role_id" = (SELECT "id" FROM "utopia_platform"."user_roles" WHERE "name" = 'USER' LIMIT 1)`);
    }

}
