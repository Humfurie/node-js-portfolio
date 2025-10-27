import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Image } from '../../image/entities/image.entity';

@Entity('experiences')
export class Experience {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ length: 255 })
  position: string;

  @Column({ length: 255 })
  company: string;

  @Column({ length: 255, nullable: true })
  location: string;

  @Column({ type: 'simple-array', nullable: true })
  description: string[];

  @Column({ name: 'start_month', type: 'int' })
  startMonth: number;

  @Column({ name: 'start_year', type: 'int' })
  startYear: number;

  @Column({ name: 'end_month', type: 'int', nullable: true })
  endMonth: number;

  @Column({ name: 'end_year', type: 'int', nullable: true })
  endYear: number;

  @Column({ name: 'is_current_position', default: false })
  isCurrentPosition: boolean;

  @Column({ name: 'display_order', default: 0 })
  displayOrder: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relationships
  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => Image, (image) => image.imageable, {
    cascade: true,
  })
  images: Image[];

  // Methods
  isCurrent(): boolean {
    return this.isCurrentPosition;
  }
}
