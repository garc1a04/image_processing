import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validationSchema } from './config/validation';
import { ImageModule } from './modules/image/image.module';
import { DatabaseModule } from './shared/database/database.module';
import configuration from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [configuration],
      validationSchema: validationSchema,
      validationOptions: {
        abortEarly: true,
      }
    }),
    ImageModule, 
    DatabaseModule
  ]
})
export class AppModule {}