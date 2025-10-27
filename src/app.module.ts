import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { CacheModule } from '@nestjs/cache-manager';
import { APP_GUARD } from '@nestjs/core';
import { typeOrmConfig } from './config/typeorm.config';

// Feature Modules
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { RoleModule } from './modules/role/role.module';
import { PermissionModule } from './modules/permission/permission.module';
import { BlogModule } from './modules/blog/blog.module';
import { ExperienceModule } from './modules/experience/experience.module';
import { ExpertiseModule } from './modules/expertise/expertise.module';
import { ImageModule } from './modules/image/image.module';

// Real Estate Modules
import { DeveloperModule } from './modules/real-estate/developer/developer.module';
import { RealEstateProjectModule } from './modules/real-estate/project/real-estate-project.module';
import { PropertyModule } from './modules/real-estate/property/property.module';
import { InquiryModule } from './modules/real-estate/inquiry/inquiry.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Database
    TypeOrmModule.forRootAsync({
      useFactory: typeOrmConfig,
    }),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000,
        limit: 10,
      },
      {
        name: 'medium',
        ttl: 60000,
        limit: 30,
      },
      {
        name: 'long',
        ttl: 60000,
        limit: 60,
      },
    ]),

    // Caching
    CacheModule.register({
      isGlobal: true,
      ttl: 1800000, // 30 minutes
    }),

    // Core Feature modules
    AuthModule,
    UserModule,
    RoleModule,
    PermissionModule,
    BlogModule,
    ExperienceModule,
    ExpertiseModule,
    ImageModule,

    // Real Estate modules
    DeveloperModule,
    RealEstateProjectModule,
    PropertyModule,
    InquiryModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
