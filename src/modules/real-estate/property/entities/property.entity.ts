import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  OneToOne,
  OneToMany,
  JoinColumn,
  BeforeInsert,
  BeforeUpdate,
  Index,
} from 'typeorm';
import slugify from 'slugify';
import { RealEstateProject } from '../../project/entities/real-estate-project.entity';
import { PropertyPricing } from '../../pricing/entities/property-pricing.entity';
import { Inquiry } from '../../inquiry/entities/inquiry.entity';
import { Image } from '../../../image/entities/image.entity';

export enum PropertyType {
  STUDIO = 'studio',
  ONE_BR = '1br',
  TWO_BR = '2br',
  THREE_BR = '3br',
  PENTHOUSE = 'penthouse',
}

export enum ListingStatus {
  AVAILABLE = 'available',
  RESERVED = 'reserved',
  SOLD = 'sold',
  NOT_AVAILABLE = 'not_available',
}

export enum Orientation {
  NORTH = 'North',
  SOUTH = 'South',
  EAST = 'East',
  WEST = 'West',
}

@Entity('properties')
@Index(['propertyType', 'listingStatus'])
@Index(['bedrooms', 'bathrooms'])
@Index(['floorLevel', 'buildingPhase'])
export class Property {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'project_id', nullable: true })
  projectId: number;

  @Column({ length: 500 })
  title: string;

  @Column({ unique: true, length: 500 })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'unit_number', length: 50, nullable: true })
  unitNumber: string;

  @Column({ name: 'floor_level', type: 'int', nullable: true })
  floorLevel: number;

  @Column({ name: 'building_phase', length: 100, nullable: true })
  buildingPhase: string;

  @Column({
    name: 'property_type',
    type: 'enum',
    enum: PropertyType,
  })
  propertyType: PropertyType;

  @Column({ name: 'floor_area', type: 'decimal', precision: 10, scale: 2 })
  floorArea: number;

  @Column({ name: 'floor_area_unit', length: 10, default: 'sqm' })
  floorAreaUnit: string;

  @Column({
    name: 'balcony_area',
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  balconyArea: number;

  @Column({ type: 'int', default: 0 })
  bedrooms: number;

  @Column({ type: 'int', default: 0 })
  bathrooms: number;

  @Column({ name: 'parking_spaces', type: 'int', default: 0 })
  parkingSpaces: number;

  @Column({
    type: 'enum',
    enum: Orientation,
    nullable: true,
  })
  orientation: Orientation;

  @Column({ name: 'view_type', length: 255, nullable: true })
  viewType: string;

  @Column({
    name: 'listing_status',
    type: 'enum',
    enum: ListingStatus,
    default: ListingStatus.AVAILABLE,
  })
  listingStatus: ListingStatus;

  @Column({ type: 'simple-array', nullable: true })
  features: string[];

  @Column({ name: 'floor_plan_url', length: 500, nullable: true })
  floorPlanUrl: string;

  @Column({ default: false })
  featured: boolean;

  @Column({ name: 'view_count', default: 0 })
  viewCount: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relationships
  @ManyToOne(() => RealEstateProject, (project) => project.properties)
  @JoinColumn({ name: 'project_id' })
  project: RealEstateProject;

  @OneToOne(() => PropertyPricing, (pricing) => pricing.property, {
    cascade: true,
  })
  pricing: PropertyPricing;

  @OneToMany(() => Inquiry, (inquiry) => inquiry.property)
  inquiries: Inquiry[];

  @OneToMany(() => Image, (image) => image.imageable)
  images: Image[];

  // Hooks
  @BeforeInsert()
  @BeforeUpdate()
  generateSlug() {
    if (this.title && !this.slug) {
      this.slug = slugify(this.title, { lower: true, strict: true });
    }
  }

  // Methods
  incrementViewCount() {
    this.viewCount += 1;
  }

  isAvailable(): boolean {
    return this.listingStatus === ListingStatus.AVAILABLE;
  }

  isReserved(): boolean {
    return this.listingStatus === ListingStatus.RESERVED;
  }

  isSold(): boolean {
    return this.listingStatus === ListingStatus.SOLD;
  }
}
