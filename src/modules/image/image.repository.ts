import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Image } from './entity/image.entity';

export class ImageRepository {
  constructor(
    @InjectRepository(Image)
    private usersRepository: Repository<Image>,
  ) {}

  async create(
    bucket_name: string,
    file_name: string,
    mimetype: string,
  ): Promise<Image> {
    const newImage = await this.usersRepository.save({
      bucket_name,
      file_name,
      mimetype,
    });

    return newImage;
  }

  async getByID(id: string): Promise<Image | null> {
    const image = await this.usersRepository.findOneBy({
      id: Number(id),
    });

    return image;
  }

  async getAll(page: number, limit: number): Promise<Image[]> {
    const take = limit || 10;
    const skip = (page - 1) * take || 0;

    const result = await this.usersRepository.find({
      take: take,
      skip: skip,
    });

    if (!result) return [];

    return result;
  }
}
