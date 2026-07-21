import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as Minio from 'minio';
import { AppConfigService } from 'src/config/app.config.service';

@Injectable()
export class MinioService implements OnModuleInit {
  private minioClient: Minio.Client;
  private readonly logger = new Logger(MinioService.name);

  constructor(private readonly appConfig: AppConfigService) {
    this.minioClient = new Minio.Client({
      endPoint: this.appConfig.minio.endpoint,
      port: this.appConfig.minio.port,
      useSSL: this.appConfig.minio.useSSL,
      accessKey: this.appConfig.minio.accessKey,
      secretKey: this.appConfig.minio.secretKey,
    });
  }

  async onModuleInit() {
    this.logger.log('Minio dependencies initialized');
    try {
      const exist = await this.minioClient.bucketExists(
        this.appConfig.minio.bucket_name,
      );

      if (!exist) {
        await this.minioClient.makeBucket(
          this.appConfig.minio.bucket_name,
          'us-east-1',
        );
      }

      await this.setupBucketWebhook('arn:minio:sqs::primary:webhook');
    } catch (err: any) {
      this.logger.error(err.message);
      throw err;
    }
  }

  private async setupBucketWebhook(webhookARN: string) {
    const queueConfig = new Minio.QueueConfig(webhookARN);
    queueConfig.addEvent(Minio.ObjectCreatedAll);

    const notificatoinConfig = new Minio.NotificationConfig();
    notificatoinConfig.add(queueConfig);

    await this.minioClient.setBucketNotification(
      this.appConfig.minio.bucket_name,
      notificatoinConfig,
    );

    this.logger.log('MinIO webhook configured successfully.');
  }

  async postFileUrl(fileName: string): Promise<string> {
    const url = await this.minioClient.presignedUrl(
      'PUT',
      this.appConfig.minio.bucket_name,
      fileName,
      60 * 5,
    );
    return url;
  }

  async getFileMetadada(fileName: string): Promise<Minio.BucketItemStat> {
    const object = await this.minioClient.statObject(
      this.appConfig.minio.bucket_name,
      fileName,
    );

    return object;
  }

  async getFileUrl(fileName: string): Promise<string> {
    return await this.minioClient.presignedUrl(
      'GET',
      this.appConfig.minio.bucket_name,
      fileName,
      60 * 5,
    );
  }

  async getFileBuffer(fileName: string): Promise<Buffer> {
    const stream = await this.minioClient.getObject(
      this.appConfig.minio.bucket_name,
      fileName,
    );

    return new Promise((resolve, reject) => {
      const chunks: any[] = [];
      stream.on('data', (chunk) => chunks.push(chunk));
      stream.on('error', reject);
      stream.on('end', () => resolve(Buffer.concat(chunks)));
    });
  }
}
