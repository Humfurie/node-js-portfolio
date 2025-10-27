import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Image } from './entities/image.entity';
import * as sharp from 'sharp';
import * as fs from 'fs/promises';
import * as path from 'path';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ImageService {
  private uploadPath: string;
  private thumbnailSizes = {
    small: 300,
    medium: 800,
    large: 1200,
  };

  constructor(
    @InjectRepository(Image)
    private imageRepository: Repository<Image>,
    private dataSource: DataSource,
    private configService: ConfigService,
  ) {
    this.uploadPath =
      this.configService.get<string>('UPLOAD_PATH') || './uploads';
  }

  async uploadImage(
    file: Express.Multer.File,
    imageableType: string,
    imageableId: number,
  ): Promise<Image> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Ensure upload directory exists
      await this.ensureUploadDir();

      // Generate unique filename
      const timestamp = Date.now();
      const ext = path.extname(file.originalname);
      const basename = path.basename(file.originalname, ext);
      const filename = `${basename}-${timestamp}${ext}`;

      // Create type-specific directory
      const typeDir = path.join(this.uploadPath, imageableType);
      await fs.mkdir(typeDir, { recursive: true });

      // Save original image
      const imagePath = path.join(typeDir, filename);
      await fs.writeFile(imagePath, file.buffer);

      // Generate thumbnails
      const sizes: any = {};
      for (const [sizeName, width] of Object.entries(this.thumbnailSizes)) {
        const thumbnailFilename = `${basename}-${timestamp}-${sizeName}${ext}`;
        const thumbnailPath = path.join(typeDir, thumbnailFilename);

        await sharp(file.buffer)
          .resize(width, null, {
            withoutEnlargement: true,
            fit: 'inside',
          })
          .toFile(thumbnailPath);

        sizes[sizeName] = thumbnailPath;
      }

      // Get current max order
      const maxOrder = await this.imageRepository
        .createQueryBuilder('image')
        .where('image.imageable_type = :type', { type: imageableType })
        .andWhere('image.imageable_id = :id', { id: imageableId })
        .select('MAX(image.order)', 'maxOrder')
        .getRawOne();

      const order = (maxOrder?.maxOrder || 0) + 1;

      // Create image record
      const image = this.imageRepository.create({
        name: file.originalname,
        path: imagePath,
        filename: filename,
        imageableType,
        imageableId,
        mimeType: file.mimetype,
        size: file.size,
        order,
        sizes,
      });

      const savedImage = await queryRunner.manager.save(image);
      await queryRunner.commitTransaction();

      return savedImage;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async setPrimaryImage(
    imageId: number,
    imageableType: string,
    imageableId: number,
  ): Promise<Image> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Unset all primary images for this imageable
      await queryRunner.manager.update(
        Image,
        { imageableType, imageableId },
        { isPrimary: false },
      );

      // Set the new primary image
      const image = await queryRunner.manager.findOne(Image, {
        where: { id: imageId },
      });

      if (!image) {
        throw new NotFoundException('Image not found');
      }

      image.isPrimary = true;
      const savedImage = await queryRunner.manager.save(image);

      await queryRunner.commitTransaction();
      return savedImage;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async reorderImages(
    imageableType: string,
    imageableId: number,
    imageIds: number[],
  ): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      for (let i = 0; i < imageIds.length; i++) {
        await queryRunner.manager.update(
          Image,
          { id: imageIds[i], imageableType, imageableId },
          { order: i + 1 },
        );
      }

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async deleteImage(imageId: number): Promise<void> {
    const image = await this.imageRepository.findOne({
      where: { id: imageId },
    });

    if (!image) {
      throw new NotFoundException('Image not found');
    }

    // The @BeforeRemove hook will handle file deletion
    await this.imageRepository.remove(image);
  }

  async getImagesByImageable(
    imageableType: string,
    imageableId: number,
  ): Promise<Image[]> {
    return this.imageRepository.find({
      where: { imageableType, imageableId },
      order: { order: 'ASC' },
    });
  }

  private async ensureUploadDir(): Promise<void> {
    try {
      await fs.access(this.uploadPath);
    } catch {
      await fs.mkdir(this.uploadPath, { recursive: true });
    }
  }
}
