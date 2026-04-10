import { Module } from '@nestjs/common';
import { ImageController } from './image.controller';
import { MinioService } from 'src/shared/provider/minIO/minIO';
import { ImageService } from './image.service';
import { ImageRepository } from './image.repository';
import { SharpService } from 'src/shared/provider/process-image/process-image';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Image } from './entity/image.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Image])],
  controllers: [ImageController],
  providers: [MinioService, ImageService, ImageRepository, SharpService],
})
export class ImageModule {}
