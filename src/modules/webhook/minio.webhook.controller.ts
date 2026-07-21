import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
} from '@nestjs/common';
import { PayloadDTO } from './dto/payload.webhook';
import { MinIOWebhookService } from './minio.webhook.service';

@Controller('webhooks')
export class MinioWebhookController {
  private readonly logger = new Logger(MinioWebhookController.name);

  constructor(private readonly service: MinIOWebhookService) {}

  @Post('minio')
  @HttpCode(HttpStatus.OK)
  async handleMinioEvent(@Body() payload) {
    const payload_format = PayloadDTO.toDTO(payload);
    await this.service.saveMetadada(payload_format);
    this.logger.log('MinioWebhook received data: ', payload_format);
    return { success: true };
  }
}
