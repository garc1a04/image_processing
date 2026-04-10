import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

@Injectable()
export class FileSizeValidationPipe implements PipeTransform {
  transform(
    value: Express.Multer.File,
    metadata: ArgumentMetadata,
  ): Express.Multer.File {
    const oneKb = 1000;
    const valid = value.size > oneKb;
    if (!valid)
      throw new BadRequestException('O arquivo é grande demais (máximo 1KB)');

    return value;
  }
}
