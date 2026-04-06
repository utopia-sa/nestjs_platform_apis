import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1775486262678 implements MigrationInterface {
    name = 'Migration1775486262678'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_under_age_acc_details" DROP CONSTRAINT "FK_cbe6f679f666560c8991abdcca7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_under_age_acc_details" ALTER COLUMN "orderId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_course_details" DROP CONSTRAINT "FK_4a2a71252b1f9fa1e54d3bd7e2c"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_course_details" ALTER COLUMN "orderId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_course_details" DROP CONSTRAINT "FK_2429952b0772a90ab9a4af89818"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_course_details" ALTER COLUMN "quotationId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_accommodation_details" DROP CONSTRAINT "FK_7d5f84404b074ce56eb8489e707"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_accommodation_details" ALTER COLUMN "quotationId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_airport_details" DROP CONSTRAINT "FK_28bf6178ec0da1050872c0f0bd2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_airport_details" ALTER COLUMN "orderId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_airport_details" DROP CONSTRAINT "FK_8ba863de6023dc54ad5ae14b226"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_airport_details" ALTER COLUMN "quotationId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_travel_ins_details" DROP CONSTRAINT "FK_916bf131d6face80fca9055206e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_travel_ins_details" ALTER COLUMN "orderId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_travel_ins_details" DROP CONSTRAINT "FK_dfec09a85179f27d63ba46be8f8"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_travel_ins_details" ALTER COLUMN "quotationId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_sessional_details" DROP CONSTRAINT "FK_ad8feb7825de70726d2e6709fcc"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_sessional_details" ALTER COLUMN "quotationId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_one_time_details" DROP CONSTRAINT "FK_1ca2bf855e3dc7d1406ea3609e3"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_one_time_details" ALTER COLUMN "quotationId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_under_age_acc_details" DROP CONSTRAINT "FK_62a701c001ccb06cf2723feb42a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_under_age_acc_details" ALTER COLUMN "quotationId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_accommodation_details" DROP CONSTRAINT "FK_de84fde447cd4030cd4b997c378"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_accommodation_details" ALTER COLUMN "orderId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_sessional_details" DROP CONSTRAINT "FK_3bdbe450affc79f9a17152de99a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_sessional_details" ALTER COLUMN "orderId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_one_time_details" DROP CONSTRAINT "FK_7d597fe361b9c6d749ab351b13d"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_one_time_details" ALTER COLUMN "orderId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_under_age_acc_details" ADD CONSTRAINT "FK_cbe6f679f666560c8991abdcca7" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_course_details" ADD CONSTRAINT "FK_4a2a71252b1f9fa1e54d3bd7e2c" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_course_details" ADD CONSTRAINT "FK_2429952b0772a90ab9a4af89818" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_accommodation_details" ADD CONSTRAINT "FK_7d5f84404b074ce56eb8489e707" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_airport_details" ADD CONSTRAINT "FK_28bf6178ec0da1050872c0f0bd2" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_airport_details" ADD CONSTRAINT "FK_8ba863de6023dc54ad5ae14b226" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_travel_ins_details" ADD CONSTRAINT "FK_916bf131d6face80fca9055206e" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_travel_ins_details" ADD CONSTRAINT "FK_dfec09a85179f27d63ba46be8f8" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_sessional_details" ADD CONSTRAINT "FK_ad8feb7825de70726d2e6709fcc" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_one_time_details" ADD CONSTRAINT "FK_1ca2bf855e3dc7d1406ea3609e3" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_under_age_acc_details" ADD CONSTRAINT "FK_62a701c001ccb06cf2723feb42a" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_accommodation_details" ADD CONSTRAINT "FK_de84fde447cd4030cd4b997c378" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_sessional_details" ADD CONSTRAINT "FK_3bdbe450affc79f9a17152de99a" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_one_time_details" ADD CONSTRAINT "FK_7d597fe361b9c6d749ab351b13d" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_one_time_details" DROP CONSTRAINT "FK_7d597fe361b9c6d749ab351b13d"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_sessional_details" DROP CONSTRAINT "FK_3bdbe450affc79f9a17152de99a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_accommodation_details" DROP CONSTRAINT "FK_de84fde447cd4030cd4b997c378"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_under_age_acc_details" DROP CONSTRAINT "FK_62a701c001ccb06cf2723feb42a"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_one_time_details" DROP CONSTRAINT "FK_1ca2bf855e3dc7d1406ea3609e3"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_sessional_details" DROP CONSTRAINT "FK_ad8feb7825de70726d2e6709fcc"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_travel_ins_details" DROP CONSTRAINT "FK_dfec09a85179f27d63ba46be8f8"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_travel_ins_details" DROP CONSTRAINT "FK_916bf131d6face80fca9055206e"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_airport_details" DROP CONSTRAINT "FK_8ba863de6023dc54ad5ae14b226"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_airport_details" DROP CONSTRAINT "FK_28bf6178ec0da1050872c0f0bd2"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_accommodation_details" DROP CONSTRAINT "FK_7d5f84404b074ce56eb8489e707"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_course_details" DROP CONSTRAINT "FK_2429952b0772a90ab9a4af89818"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_course_details" DROP CONSTRAINT "FK_4a2a71252b1f9fa1e54d3bd7e2c"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_under_age_acc_details" DROP CONSTRAINT "FK_cbe6f679f666560c8991abdcca7"`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_one_time_details" ALTER COLUMN "orderId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_one_time_details" ADD CONSTRAINT "FK_7d597fe361b9c6d749ab351b13d" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_sessional_details" ALTER COLUMN "orderId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_sessional_details" ADD CONSTRAINT "FK_3bdbe450affc79f9a17152de99a" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_accommodation_details" ALTER COLUMN "orderId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_accommodation_details" ADD CONSTRAINT "FK_de84fde447cd4030cd4b997c378" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_under_age_acc_details" ALTER COLUMN "quotationId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_under_age_acc_details" ADD CONSTRAINT "FK_62a701c001ccb06cf2723feb42a" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_one_time_details" ALTER COLUMN "quotationId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_one_time_details" ADD CONSTRAINT "FK_1ca2bf855e3dc7d1406ea3609e3" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_sessional_details" ALTER COLUMN "quotationId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_sessional_details" ADD CONSTRAINT "FK_ad8feb7825de70726d2e6709fcc" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_travel_ins_details" ALTER COLUMN "quotationId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_travel_ins_details" ADD CONSTRAINT "FK_dfec09a85179f27d63ba46be8f8" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_travel_ins_details" ALTER COLUMN "orderId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_travel_ins_details" ADD CONSTRAINT "FK_916bf131d6face80fca9055206e" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_airport_details" ALTER COLUMN "quotationId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_airport_details" ADD CONSTRAINT "FK_8ba863de6023dc54ad5ae14b226" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_airport_details" ALTER COLUMN "orderId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_airport_details" ADD CONSTRAINT "FK_28bf6178ec0da1050872c0f0bd2" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_accommodation_details" ALTER COLUMN "quotationId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_accommodation_details" ADD CONSTRAINT "FK_7d5f84404b074ce56eb8489e707" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_course_details" ALTER COLUMN "quotationId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."quotation_course_details" ADD CONSTRAINT "FK_2429952b0772a90ab9a4af89818" FOREIGN KEY ("quotationId") REFERENCES "utopia_platform"."quotations"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_course_details" ALTER COLUMN "orderId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_course_details" ADD CONSTRAINT "FK_4a2a71252b1f9fa1e54d3bd7e2c" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_under_age_acc_details" ALTER COLUMN "orderId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "utopia_platform"."order_under_age_acc_details" ADD CONSTRAINT "FK_cbe6f679f666560c8991abdcca7" FOREIGN KEY ("orderId") REFERENCES "utopia_platform"."orders"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
