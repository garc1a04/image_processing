import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  const logger = new Logger("Bootstrap");
  const config = new DocumentBuilder()
  .setTitle('Image Processing')
  .setDescription(
    'This project involves creating a backend system for an image processing service similar to Cloudinary.(roadmap.sh)',
  )
  .setVersion('2.0')
  .build();
  
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);
  
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 3000);
  logger.log(`Server run on: ${process.env.URL ?? 'http://localhost:3000/api'}`);
  logger.log(`Docs run on: ${process.env.URL_DOCS ?? 'http://localhost:3000/api/docs'}`);
}

bootstrap();