import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validationSchema } from './config/validation';
import { ImageModule } from './modules/image/image.module';
import { DatabaseModule } from './shared/database/database.module';
import configuration from './config/configuration';
import { AppConfigModule } from './config/app.config.module';
import { WebHookModule } from './modules/webhook/webhook.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      expandVariables: true,
      validationSchema: validationSchema,
      validationOptions: {
        abortEarly: true,
      },
      load: [configuration],
    }),
    ImageModule,
    DatabaseModule,
    AppConfigModule,
    WebHookModule,
  ],
})
export class AppModule {}
