import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MinioConfig, postgresConfig, SystemConfig } from './type';

@Injectable()
export class AppConfigService {
  constructor(private readonly configService: ConfigService) {}

  get system(): SystemConfig {
    return this.configService.get<SystemConfig>('system', { infer: true });
  }

  get minio(): MinioConfig {
    return this.configService.get<MinioConfig>('minio', { infer: true });
  }

  get database(): postgresConfig {
    return this.configService.get<postgresConfig>('postgres', { infer: true });
  }
}
