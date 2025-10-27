import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { RealEstateProject } from '../../project/entities/real-estate-project.entity';
import { Image } from '../../../image/entities/image.entity';

@Entity('developers')
export class Developer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'company_name', length: 255 })
  @Index()
  companyName: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ length: 255, nullable: true })
  address: string;

  @Column({ length: 100, nullable: true })
  city: string;

  @Column({ length: 100, nullable: true })
  province: string;

  @Column({ name: 'postal_code', length: 20, nullable: true })
  postalCode: string;

  @Column({ name: 'contact_person', length: 255, nullable: true })
  contactPerson: string;

  @Column({ name: 'contact_email', length: 255, nullable: true })
  contactEmail: string;

  @Column({ name: 'contact_phone', length: 50, nullable: true })
  contactPhone: string;

  @Column({ length: 500, nullable: true })
  website: string;

  @Column({ name: 'license_number', length: 100, nullable: true })
  licenseNumber: string;

  @Column({ name: 'established_year', type: 'int', nullable: true })
  establishedYear: number;

  @Column({ name: 'logo_url', length: 500, nullable: true })
  logoUrl: string;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relationships
  @OneToMany(() => RealEstateProject, (project) => project.developer)
  projects: RealEstateProject[];

  @OneToMany(() => Image, (image) => image.imageable)
  images: Image[];
}
