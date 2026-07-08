import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfigModule } from 'src/config/app.config.module';
import { AppConfigService } from 'src/config/app.config.service';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [AppConfigModule],
      inject: [AppConfigService],
      useFactory: (appConfig: AppConfigService) => {
        return {
          type: appConfig.database.type,
          host: appConfig.database.host,
          port: appConfig.database.port,
          username: appConfig.database.username,
          password: appConfig.database.password,
          database: appConfig.database.database,
          autoLoadEntities: appConfig.database.auto_load_entities,
          synchronize: appConfig.database.synchronize,
        };
      },
    }),
  ],
})
export class DatabaseModule {}
