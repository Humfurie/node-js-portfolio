import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  BeforeRemove,
  Index,
} from 'typeorm';
import * as fs from 'fs/promises';

@Entity('images')
@Index(['imageableType', 'imageableId'])
export class Image {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 500 })
  path: string;

  @Column({ name: 'imageable_type', length: 255 })
  imageableType: string;

  @Column({ name: 'imageable_id' })
  imageableId: number;

  @Column({ length: 255 })
  filename: string;

  @Column({ name: 'mime_type', length: 100 })
  mimeType: string;

  @Column()
  size: number;

  @Column({ default: 0 })
  order: number;

  @Column({ name: 'is_primary', default: false })
  isPrimary: boolean;

  @Column({ type: 'json', nullable: true })
  sizes: {
    small?: string;
    medium?: string;
    large?: string;
  };

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Polymorphic relationship accessor
  imageable: any;

  // Hooks
  @BeforeRemove()
  async deleteFiles() {
    try {
      // Delete main image
      await fs.unlink(this.path);

      // Delete thumbnails
      if (this.sizes) {
        for (const size of Object.values(this.sizes)) {
          if (size) {
            await fs.unlink(size);
          }
        }
      }
    } catch (error) {
      console.error('Error deleting image files:', error);
    }
  }

  // Methods
  getUrl(size?: 'small' | 'medium' | 'large'): string {
    if (size && this.sizes && this.sizes[size]) {
      return this.sizes[size].replace(/^\.\//, '/');
    }
    return this.path.replace(/^\.\//, '/');
  }

  async setPrimary() {
    // This will be handled in the service layer
    this.isPrimary = true;
  }
}
