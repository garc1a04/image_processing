import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Res,
  ServiceUnavailableException
} from '@nestjs/common';
import {
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import type { Response } from 'express';
import { ImageTransformDTO } from './dto/image-transform.dto';
import { ResponseURLPresigned } from './dto/response/response-URL.dto';
import { ImageService } from './image.service';

@Controller('images')
export class ImageController {

  constructor(private readonly service: ImageService) {}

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

  @Get(':id/download')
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

  @Get(':id/object-url')
  @ApiOperation({
    summary: 'Pegar a URL do objeto (TODO)',
  })
  @ApiResponse({ status: 200, description: 'URL obtida com sucesso.' })
  @ApiResponse({ status: 404, description: 'Foto não encontrada' })
  async getObjectUrlImage(
    @Param('id') id: string,
    @Res() res: Response,
  ): Promise<void> {
    //TODO implementar a lógica
    throw new ServiceUnavailableException("Endpoint não implementado");
  }
}