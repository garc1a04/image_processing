import { MinioService } from 'src/shared/provider/minIO/minIO';
import { ImageTransformDTO } from './dto/image-transform.dto';
import { PaginationDTO } from './dto/pagination.dto';
import { ImageRepository } from './image.repository';
import { SharpService } from 'src/shared/provider/process-image/process-image';
import { ResponseImageDTO } from './dto/response/image-response.dto';
import { Inject, NotFoundException } from '@nestjs/common';
import { ResponseImageDownload } from './dto/response-download.dto';
import { ResponseURLPresigned } from './dto/response/response-URL.dto';

export class ImageService {
  constructor(
    @Inject(MinioService)
    private readonly providerFile: MinioService,
    @Inject(ImageRepository)
    private readonly repo: ImageRepository,
    @Inject(SharpService)
    private readonly providerTransformation: SharpService,
  ) {}

  async createImageURL(): Promise<ResponseURLPresigned> {
    const name = `image_${new Date().getMilliseconds()}`;
    const url = await this.providerFile.postFileUrl(name);
    return ResponseURLPresigned.toEntity(url);
  }

  async transformeImage(
    id: string,
    data: ImageTransformDTO,
  ): Promise<ResponseImageDownload> {
    const result = await this.repo.getByID(id);
    if (!result) throw new NotFoundException('Imagem não encontrada');

    const bucket = await this.providerFile.getFileBuffer(result.file_name);

    const buffer = await this.providerTransformation.applyTransformations(
      bucket,
      data,
    );

    console.log(data.transformations.format);
    return {
      buffer: buffer,
      file_name: result.file_name,
      mimetype: data.transformations.format || result.mimetype,
    };
  }

  async getImageByID(id: string): Promise<ResponseURLPresigned> {
    const result = await this.repo.getByID(id);
    if (!result) throw new NotFoundException('Imagem não encontrada');

    const bucket = await this.providerFile.getFileUrl(result.file_name);

    return { url: bucket };
  }

  async getImage(pagination: PaginationDTO): Promise<ResponseImageDTO[]> {
    const result = await this.repo.getAll(pagination.page, pagination.limit);
    return result.map((e) => ResponseImageDTO.fromEntity(e));
  }

  async downloadImage(id: string): Promise<ResponseImageDownload> {
    const result = await this.repo.getByID(id);
    if (!result) throw new NotFoundException('Imagem não encontrada');

    const bucket = await this.providerFile.getFileBuffer(result.file_name);

    return {
      buffer: bucket,
      file_name: result.file_name,
      mimetype: result.mimetype,
    };
  }
}
