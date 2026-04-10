import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import { FileSizeValidationPipe } from 'src/shared/pipe/file-validation.pipe';
import { FileUploadDto } from '../DTO/create-image.dto';
import { ImageTransformDTO } from '../DTO/image-transform.dto';
import { PaginationDTO } from '../DTO/pagination.dto';
import { ImageService } from './image.service';
import { ResponseImageDTO } from '../DTO/response/image-response.dto';
import type { Response } from 'express';
import { ResponseURLPresigned } from '../DTO/response/response-URL.dot';

@Controller('images')
export class ImageController {
  constructor(private readonly service: ImageService) {}
  @Post()
  @ApiOperation({
    summary: 'Salva uma imagem',
    description:
      'Armazena a foto em um gerenciador de arquivos e responde com a URL assinada',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: FileUploadDto })
  @ApiResponse({ status: 200, description: 'Foto salva com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @UseInterceptors(FileInterceptor('file'))
  async createImage(
    @UploadedFile(new FileSizeValidationPipe()) file: Express.Multer.File,
  ): Promise<ResponseImageDTO> {
    const result = await this.service.createImage(file);
    return result;
  }

  @Post('presigned')
  @ApiOperation({
    summary: 'Envia uma URL para o cliente subir a foto',
  })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 200, description: 'URL enviada.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async createImageURL(): Promise<ResponseURLPresigned> {
    const result = await this.service.createImageURL();
    return result;
  }

  @Post('/:id/transformations')
  @ApiOperation({
    summary: 'Aplica transformações em uma imagem',
    description: 'Pega a foto armazenada e aplica transformações nela.',
  })
  @ApiParam({ name: 'id' })
  @ApiBody({ type: ImageTransformDTO })
  @ApiResponse({ status: 200, description: 'Foto salva com sucesso.' })
  @ApiResponse({ status: 404, description: 'Foto não encontrada' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  async transformImage(
    @Param('id') id: string,
    @Body() data: ImageTransformDTO,
    @Res() res: Response,
  ): Promise<void> {
    const result = await this.service.transformeImage(id, data);

    res.set({
      'Content-Type': result.mimetype,
      'Content-Disposition': `attachment; filename="${result.file_name.split('.')[0]}"`,
      'Content-Length': result.buffer.length,
    });

    res.end(result.buffer);
  }

  @Get('/:id')
  @ApiOperation({
    summary: 'Entrega a url assinada da foto',
  })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 200, description: 'Foto entregue com sucesso.' })
  @ApiResponse({ status: 404, description: 'Foto não encontrada' })
  async getImageByID(@Param('id') id: string): Promise<ResponseURLPresigned> {
    const result = await this.service.getImageByID(id);
    return result;
  }

  @Get('')
  @ApiOperation({
    summary: 'Entrega todos os dados armazenados no banco de dados',
  })
  @ApiResponse({ status: 200, description: 'Foto entregue com sucesso.' })
  @ApiResponse({ status: 404, description: 'Foto não encontrada' })
  async getImage(@Query() data: PaginationDTO): Promise<ResponseImageDTO[]> {
    return await this.service.getImage(data);
  }

  @Get('download/:id')
  @ApiOperation({
    summary: 'baixa a foto baseada no id',
  })
  @ApiResponse({ status: 200, description: 'Foto entregue com sucesso.' })
  @ApiResponse({ status: 404, description: 'Foto não encontrada' })
  async getDownloadImage(
    @Param('id') id: string,
    @Res() res: Response,
  ): Promise<void> {
    const data = await this.service.downloadImage(id);

    res.set({
      'Content-Type': data.mimetype,
      'Content-Disposition': `attachment; filename="${data.file_name}"`,
      'Content-Length': data.buffer.length,
    });

    res.end(data.buffer);
  }
}
