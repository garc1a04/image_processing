import { MinioService } from 'src/shared/provider/minIO/minIO';
import { ImageTransformDTO } from '../DTO/image-transform.dto';
import { PaginationDTO } from '../DTO/pagination.dto';
import { ImageRepository } from './image.repository';
import { SharpService } from 'src/shared/provider/process-image/process-image';
import { ResponseImageDTO } from '../DTO/response/image-response.dto';
import { Inject, NotFoundException } from '@nestjs/common';
import { ResponseImageDownload } from '../DTO/response-download.dto';
import { ResponseURLPresigned } from '../DTO/response/response-URL.dot';

export class ImageService {
  private readonly BUCKET_NAME = 'files';

  constructor(
    @Inject(MinioService)
    private readonly providerFile: MinioService,
    @Inject(ImageRepository)
    private readonly repo: ImageRepository,
    private readonly providerTransformation: SharpService,
  ) {}

  async createImage(file: Express.Multer.File): Promise<ResponseImageDTO> {
    const bucket = await this.providerFile.uploadArquivo(
      this.BUCKET_NAME,
      file.originalname,
      file.buffer,
    );

    const result = await this.repo.create(
      bucket.bucket_name,
      bucket.file_name,
      file.mimetype,
    );
    return ResponseImageDTO.fromEntity(result);
  }

  async createImageURL(): Promise<ResponseURLPresigned> {
    const name = `image_${new Date().getMilliseconds()}`;
    const bucket = await this.providerFile.postFileUrl(this.BUCKET_NAME, name);
    await this.repo.create(this.BUCKET_NAME, name, '');
    return { url: bucket };
  }

  async transformeImage(
    id: string,
    data: ImageTransformDTO,
  ): Promise<ResponseImageDownload> {
    const result = await this.repo.getByID(id);
    if (!result) throw new NotFoundException('Imagem não encontrada');

    const bucket = await this.providerFile.getFileBuffer(
      this.BUCKET_NAME,
      result.file_name,
    );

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

    const bucket = await this.providerFile.getFileUrl(
      this.BUCKET_NAME,
      result.file_name,
    );

    return { url: bucket };
  }

  async getImage(pagination: PaginationDTO): Promise<ResponseImageDTO[]> {
    const result = await this.repo.getAll(pagination.page, pagination.limit);
    return result.map((e) => ResponseImageDTO.fromEntity(e));
  }

  async downloadImage(id: string): Promise<ResponseImageDownload> {
    const result = await this.repo.getByID(id);
    if (!result) throw new NotFoundException('Imagem não encontrada');

    const bucket = await this.providerFile.getFileBuffer(
      this.BUCKET_NAME,
      result.file_name,
    );

    return {
      buffer: bucket,
      file_name: result.file_name,
      mimetype: result.mimetype,
    };
  }
}
