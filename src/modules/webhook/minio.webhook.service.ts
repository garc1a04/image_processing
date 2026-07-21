import { BadRequestException, Inject } from '@nestjs/common';
import { ImageRepository } from '../image/image.repository';
import { PayloadDTO } from './dto/payload.webhook';
import { MinioService } from 'src/shared/provider/minIO/minIO';

export class MinIOWebhookService {
  constructor(
    @Inject(ImageRepository)
    private readonly repo: ImageRepository,

    @Inject(MinioService)
    private readonly serviceMinio: MinioService,
  ) {}

  async saveMetadada(payload: PayloadDTO | undefined) {
    if (!payload) throw new BadRequestException('Error on send metadada');
    const data = await this.serviceMinio.getFileMetadada(payload.key);
    console.log(data);
  }
}
