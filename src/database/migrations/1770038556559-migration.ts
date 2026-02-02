import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1770038556559 implements MigrationInterface {
    name = 'Migration1770038556559'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "utopia_platform"."currency_exchange_rates" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_date" TIMESTAMP NOT NULL DEFAULT now(), "updated_date" TIMESTAMP NOT NULL DEFAULT now(), "deleted_date" TIMESTAMP, "rate" numeric(10,6) NOT NULL, "from_currency_id" uuid, "to_currency_id" uuid, CONSTRAINT "UQ_f0b10b62da4cf088fc67444dbd5" UNIQUE ("from_currency_id", "to_currency_id"), CONSTRAINT "PK_9fbd34f12255e2ee1905bd39bf5" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."currency_exchange_rates" ADD CONSTRAINT "FK_f853cbf5983c77bd88d34e8c6cd" FOREIGN KEY ("from_currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."currency_exchange_rates" ADD CONSTRAINT "FK_6278b4297f3562fa64f783dc728" FOREIGN KEY ("to_currency_id") REFERENCES "utopia_platform"."currencies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."currency_exchange_rates" DROP CONSTRAINT "FK_6278b4297f3562fa64f783dc728"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."currency_exchange_rates" DROP CONSTRAINT "FK_f853cbf5983c77bd88d34e8c6cd"`);
        await queryRunner.query(`DROP TABLE "utopia_platform"."currency_exchange_rates"`);
    }

}
