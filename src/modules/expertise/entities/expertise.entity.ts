import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum ExpertiseCategory {
  BACKEND = 'be',
  FRONTEND = 'fe',
  TOOLS_DEVOPS = 'td',
}

@Entity('expertises')
export class Expertise {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 500, nullable: true })
  image: string;

  @Column({
    name: 'category_slug',
    type: 'enum',
    enum: ExpertiseCategory,
    default: ExpertiseCategory.BACKEND,
  })
  categorySlug: ExpertiseCategory;

  @Column({ default: 0 })
  order: number;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
