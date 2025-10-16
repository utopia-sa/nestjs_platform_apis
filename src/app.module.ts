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
import { ServiceModule } from './service/service.module';
import { ApplicationModule } from './application/application.module';
import { ProfileModule } from './profile/profile.module';
import { LocationModule } from './location/location.module';
import { InstituteBranchesModule } from './institute-branch/institute-branch.module';
import { ChatModule } from './chat/chat.module';
import { LandingModule } from './landing/landing.module';
import { PackageModule } from './packages/package.module';
import { DurationModule } from './duration/duration.module';
import { FinanceModule } from './finance/finance.module';
import { FinanceController } from './finance/finance.controller';
import { StoriesModule } from './stories/stories.module';

@Module({
  imports: [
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
    LandingModule,
    PackageModule,
    DurationModule,
    FinanceModule,
    StoriesModule,
  ],
  providers: [
    // {
    //   provide: APP_GUARD,
    //   useClass: RolesGuard,
    // },
  ],
})
export class AppModule {}
