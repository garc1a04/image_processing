import { Module } from '@nestjs/common';
import { MinioWebhookController } from './minio.webhook.controller';
import { MinIOWebhookService } from './minio.webhook.service';
import { ImageRepository } from '../image/image.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Image } from '../image/entity/image.entity';
import { MinioService } from 'src/shared/provider/minIO/minIO';

@Module({
  imports: [TypeOrmModule.forFeature([Image])],
  controllers: [MinioWebhookController],
  providers: [MinIOWebhookService, ImageRepository, MinioService],
})
export class WebHookModule {}
