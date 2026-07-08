import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('images')
export class Image {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  file_name!: string;

  @Column()
  bucket_name!: string;

  @Column()
  mimetype!: string;
}
