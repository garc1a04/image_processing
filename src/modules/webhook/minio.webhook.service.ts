import { Inject } from '@nestjs/common';
import { ImageRepository } from '../image/image.repository';
import { PayloadDTO } from './dto/payload.webhook';

export class MinIOWebhookService {
  constructor(
    @Inject(ImageRepository)
    private readonly repo: ImageRepository,
  ) {}

  async saveMetadada(payload: PayloadDTO) {}
}
