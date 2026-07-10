import { Injectable, InternalServerErrorException } from '@nestjs/common';
import sharp from 'sharp';
import { ImageTransformDTO } from 'src/modules/image/dto/image-transform.dto';

@Injectable()
export class SharpService {
  async applyTransformations(
    imageBuffer: Buffer,
    dto: ImageTransformDTO,
  ): Promise<Buffer> {
    try {
      const { transformations } = dto;
      let pipeline = sharp(imageBuffer);

      if (transformations.resize) {
        pipeline = pipeline.resize({
          width: transformations.resize.width,
          height: transformations.resize.height,
          fit: 'cover',
        });
      }

      if (transformations.crop) {
        pipeline = pipeline.extract({
          width: transformations.crop.width,
          height: transformations.crop.height,
          left: transformations.crop.x,
          top: transformations.crop.y,
        });
      }

      if (transformations.rotate) {
        pipeline = pipeline.rotate(transformations.rotate);
      }

      if (transformations.filters) {
        if (transformations.filters.grayscale) {
          pipeline = pipeline.grayscale();
        }

        if (transformations.filters.sepia) {
          pipeline = pipeline.recomb([
            [0.3588, 0.7044, 0.1355],
            [0.299, 0.587, 0.114],
            [0.2392, 0.4696, 0.0912],
          ]);
        }
      }

      if (transformations.format) {
        pipeline = pipeline.toFormat(
          transformations.format as keyof sharp.FormatEnum,
          {
            quality: 80,
            progressive: true,
          },
        );
      }

      return await pipeline.toBuffer();
    } catch (error) {
      console.error('Erro no processamento:', error);
      throw new InternalServerErrorException(
        'Falha ao processar as transformações da imagem.',
      );
    }
  }
}
