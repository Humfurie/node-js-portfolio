import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import slugify from 'slugify';
import { Developer } from '../../developer/entities/developer.entity';
import { Property } from '../../property/entities/property.entity';
import { Image } from '../../../image/entities/image.entity';

export enum ProjectType {
  CONDOMINIUM = 'condominium',
  HOUSE_AND_LOT = 'house_and_lot',
  TOWNHOUSE = 'townhouse',
  COMMERCIAL = 'commercial',
}

export enum ProjectStatus {
  PRE_SELLING = 'pre-selling',
  READY_FOR_OCCUPANCY = 'ready_for_occupancy',
  COMPLETED = 'completed',
}

@Entity('real_estate_projects')
export class RealEstateProject {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'developer_id' })
  developerId: number;

  @Column({ length: 255 })
  name: string;

  @Column({ unique: true, length: 255 })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    name: 'project_type',
    type: 'enum',
    enum: ProjectType,
  })
  projectType: ProjectType;

  @Column({ length: 500, nullable: true })
  address: string;

  @Column({ length: 100, nullable: true })
  city: string;

  @Column({ length: 100, nullable: true })
  province: string;

  @Column({ length: 100, nullable: true })
  region: string;

  @Column({ length: 100, default: 'Philippines' })
  country: string;

  @Column({ name: 'postal_code', length: 20, nullable: true })
  postalCode: string;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude: number;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude: number;

  @Column({ name: 'turnover_date', type: 'date', nullable: true })
  turnoverDate: Date;

  @Column({ name: 'completion_year', type: 'int', nullable: true })
  completionYear: number;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.PRE_SELLING,
  })
  status: ProjectStatus;

  @Column({ name: 'total_units', type: 'int', nullable: true })
  totalUnits: number;

  @Column({ name: 'total_floors', type: 'int', nullable: true })
  totalFloors: number;

  @Column({ type: 'simple-array', nullable: true })
  amenities: string[];

  @Column({ name: 'virtual_tour_url', length: 500, nullable: true })
  virtualTourUrl: string;

  @Column({ default: false })
  featured: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Developer, (developer) => developer.projects)
  @JoinColumn({ name: 'developer_id' })
  developer: Developer;

  @OneToMany(() => Property, (property) => property.project)
  properties: Property[];

  @OneToMany(() => Image, (image) => image.imageable)
  images: Image[];

  // Hooks
  @BeforeInsert()
  @BeforeUpdate()
  generateSlug() {
    if (this.name && !this.slug) {
      this.slug = slugify(this.name, { lower: true, strict: true });
    }
  }
}
