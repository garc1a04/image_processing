import { Module } from '@nestjs/common';
import { MinioWebhookController } from './minio.webhook.controller';
import { MinIOWebhookService } from './minio.webhook.service';
import { ImageRepository } from '../image/image.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Image } from '../image/entity/image.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Image])],
  controllers: [MinioWebhookController],
  providers: [MinIOWebhookService, ImageRepository],
})
export class WebHookModule {}
