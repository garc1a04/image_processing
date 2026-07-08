import { Injectable, Logger } from '@nestjs/common';
import * as Minio from 'minio';
import { AppConfigService } from 'src/config/app.config.service';

@Injectable()
export class MinioService {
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

  async uploadArquivo(
    bucketName: string,
    fileName: string,
    fileBuffer: Buffer,
  ) {
    console.log({ bucketName, fileName, fileBuffer });
    const bucketExists = await this.minioClient.bucketExists(bucketName);

    if (!bucketExists) {
      await this.minioClient.makeBucket(bucketName, 'us-east-1');
      this.logger.log(`Bucket '${bucketName}' criado com sucesso.`);
    }

    await this.minioClient.putObject(bucketName, fileName, fileBuffer);
    this.logger.log(`Arquivo '${fileName}' salvo no bucket '${bucketName}'.`);

    return {
      success: true,
      bucket_name: bucketName,
      file_name: fileName,
      message: 'Upload concluído!',
    };
  }

  async postFileUrl(bucketName: string, fileName: string): Promise<string> {
    return await this.minioClient.presignedUrl(
      'PUT',
      bucketName,
      fileName,
      60 * 5,
    );
  }

  async getFileUrl(bucketName: string, fileName: string): Promise<string> {
    return await this.minioClient.presignedUrl(
      'GET',
      bucketName,
      fileName,
      60 * 5,
    );
  }

  async getFileBuffer(bucketName: string, fileName: string): Promise<Buffer> {
    const stream = await this.minioClient.getObject(bucketName, fileName);

    return new Promise((resolve, reject) => {
      const chunks: any[] = [];
      stream.on('data', (chunk) => chunks.push(chunk));
      stream.on('error', reject);
      stream.on('end', () => resolve(Buffer.concat(chunks)));
    });
  }
}
