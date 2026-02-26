import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { UserModule } from './user/user.module';
import { InstituteModule } from './institute/institute.module';
// import { APP_GUARD } from '@nestjs/core';
// import { RolesGuard } from './auth/guards/role.guard';
import { ZohoModule } from './zoho/zoho.module';
import { CategoryModule } from './category/category.module';
import { ServiceModule } from './sub-category/sub-category.module';
import { ApplicationModule } from './application/application.module';
import { ProfileModule } from './profile/profile.module';
import { LocationModule } from './location/location.module';
import { InstituteBranchesModule } from './institute-branch/institute-branch.module';
import { ChatModule } from './chat/chat.module';
import { FormModule } from './form/form.module';
import { CourseModule } from './course/course.module';
import { DurationModule } from './duration/duration.module';
import { FinanceModule } from './finance/finance.module';
import { StoryModule } from './story/story.module';
import { UploadAssetsModule } from './upload-assets/upload-assets.module';
import { MailModule } from './mail/mail.module';
import { OtpModule } from './otp/otp.module';
import { SmsModule } from './sms/sms.module';
import { TemplateModule } from './template/template.module';
import { PriceCalculatorModule } from './price-calculator/price-calculator.module';
import { AccommodationModule } from './accommodation/accommodation.module';
import { PackageModule } from './package/package.module';
import { FavoriteModule } from './favorite/favorite.module';
import { CacheManagerModule } from './cache-manager/cache-manager.module';

import { AirportModule } from './airport/airport.module';
import { InstituteBranchFeeModule } from './institute-branch-fee/institute-branch-fee.module';
import { IntervalFeeMangerModule } from './interval-fee-manger/interval-fee-manger.module';
import { PackageBuilderModule } from './package-builder/package-builder.module';
import { ConsultationModule } from './consultation/consultation.module';
import { OrdersModule } from './orders/orders.module';
import { PartnerApplicationModule } from './partner-application/partner-application.module';
import { SentryGlobalFilter, SentryModule } from '@sentry/nestjs/setup';
import { SentryTestModule } from './sentry-test/sentry-test.module';
import { APP_FILTER } from '@nestjs/core';

@Module({
  imports: [
    SentryModule.forRoot(),

    ConfigModule,
    DatabaseModule,
    AuthModule,
    UserModule,
    InstituteModule,
    ZohoModule,
    CategoryModule,
    ServiceModule,
    ApplicationModule,
    ProfileModule,
    LocationModule,
    InstituteBranchesModule,
    ChatModule,
    FormModule,
    CourseModule,
    DurationModule,
    FinanceModule,
    StoryModule,
    UploadAssetsModule,
    MailModule,
    OtpModule,
    SmsModule,
    TemplateModule,
    PriceCalculatorModule,
    AccommodationModule,
    FavoriteModule,
    AirportModule,
    InstituteBranchFeeModule,
    PackageModule,
    IntervalFeeMangerModule,
    PackageBuilderModule,
    ConsultationModule,
    OrdersModule,
    PartnerApplicationModule,
    SentryTestModule,
    CacheManagerModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: SentryGlobalFilter,
    },
  ],
  controllers: [],
})
export class AppModule {}
