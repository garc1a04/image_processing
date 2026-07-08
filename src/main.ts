import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AppConfigService } from './config/app.config.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');
  const config = new DocumentBuilder()
    .setTitle('Image Processing')
    .setDescription(
      'This project involves creating a backend system for an image processing service similar to Cloudinary.(roadmap.sh)',
    )
    .setVersion('2.0')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);

  const configuration = app.get(AppConfigService);
  app.setGlobalPrefix('api');
  await app.listen(configuration.system.port);
  logger.log(`Server run on: ${configuration.system.url}`);
  logger.log(`Docs run on: ${configuration.system.url_docs}`);
}

bootstrap();
