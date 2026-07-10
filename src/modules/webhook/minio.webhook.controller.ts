import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
} from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { MinIOWebhookService } from './minio.webhook.service';

@Controller('webhooks')
export class MinioWebhookController {
  private readonly logger = new Logger(MinioWebhookController.name);

  constructor(private readonly service: MinIOWebhookService) {}

  @ApiProperty()
  @Post('minio')
  @HttpCode(HttpStatus.OK)
  handleMinioEvent(@Body() payload) {
    console.log(payload);
    // await this.service.saveMetadada(PayloadDTO.toDTO(payload));
    this.logger.log('MinioWebhook received data: ', payload);
    return { success: true };
  }
}
