import { Module } from '@nestjs/common';
import { ImageModule } from './Modules/image/image.module';
import { DatabaseModule } from './shared/database/database.module';

@Module({
  imports: [ImageModule, DatabaseModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
