import { Image } from 'src/modules/image/entity/image.entity';

export class ResponseImageDTO {
  id!: number;
  bucket_name!: string;
  file_name!: string;

  static fromEntity(data: Image): ResponseImageDTO {
    const dto = new ResponseImageDTO();
    dto.id = data.id;
    dto.bucket_name = data.bucket_name;
    dto.file_name = data.file_name;
    return dto;
  }
}
