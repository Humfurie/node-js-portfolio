import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  BeforeInsert,
  BeforeUpdate,
  Index,
} from 'typeorm';
import slugify from 'slugify';

export enum BlogStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  PRIVATE = 'private',
}

@Entity('blogs')
@Index(['status', 'publishedAt'])
export class Blog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 500 })
  title: string;

  @Column({ unique: true, length: 500 })
  slug: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'text', nullable: true })
  excerpt: string;

  @Column({
    type: 'enum',
    enum: BlogStatus,
    default: BlogStatus.DRAFT,
  })
  status: BlogStatus;

  @Column({ name: 'featured_image', length: 500, nullable: true })
  featuredImage: string;

  @Column({ type: 'json', nullable: true, name: 'meta_data' })
  metaData: {
    title?: string;
    description?: string;
    keywords?: string[];
  };

  @Column({ type: 'simple-array', nullable: true })
  tags: string[];

  @Column({ name: 'is_primary', default: false })
  isPrimary: boolean;

  @Column({ name: 'sort_order', default: 0 })
  sortOrder: number;

  @Column({ name: 'view_count', default: 0 })
  viewCount: number;

  @Column({ name: 'published_at', type: 'timestamp', nullable: true })
  publishedAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Hooks
  @BeforeInsert()
  @BeforeUpdate()
  generateSlug() {
    if (this.title && !this.slug) {
      this.slug = slugify(this.title, { lower: true, strict: true });
    }
  }

  @BeforeInsert()
  @BeforeUpdate()
  generateExcerpt() {
    if (this.content && !this.excerpt) {
      // Strip HTML tags and take first 200 characters
      const plainText = this.content.replace(/<[^>]*>/g, '');
      this.excerpt = plainText.substring(0, 200) + '...';
    }
  }

  // Methods
  incrementViewCount() {
    this.viewCount += 1;
  }

  getDisplayImage(): string | null {
    if (this.featuredImage) {
      return this.featuredImage;
    }

    // Extract first image from content
    const imgMatch = this.content.match(/<img[^>]+src="([^">]+)"/);
    return imgMatch ? imgMatch[1] : null;
  }

  isPublished(): boolean {
    return this.status === BlogStatus.PUBLISHED;
  }

  isDraft(): boolean {
    return this.status === BlogStatus.DRAFT;
  }
}
