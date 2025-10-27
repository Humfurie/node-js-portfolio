import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Property } from '../../property/entities/property.entity';

export enum InquiryType {
  SITE_VISIT = 'site_visit',
  PRICING_INFO = 'pricing_info',
  AVAILABILITY = 'availability',
  FINANCING = 'financing',
  GENERAL = 'general',
}

export enum InquiryStatus {
  NEW = 'new',
  IN_PROGRESS = 'in_progress',
  RESPONDED = 'responded',
  CLOSED = 'closed',
}

@Entity('inquiries')
@Index(['status', 'createdAt'])
export class Inquiry {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'property_id' })
  propertyId: number;

  @Column({ name: 'customer_name', length: 255 })
  customerName: string;

  @Column({ name: 'customer_email', length: 255 })
  @Index()
  customerEmail: string;

  @Column({ name: 'customer_phone', length: 50, nullable: true })
  customerPhone: string;

  @Column({
    name: 'inquiry_type',
    type: 'enum',
    enum: InquiryType,
    default: InquiryType.GENERAL,
  })
  inquiryType: InquiryType;

  @Column({ type: 'text' })
  message: string;

  @Column({ name: 'preferred_contact_time', length: 255, nullable: true })
  preferredContactTime: string;

  @Column({
    type: 'enum',
    enum: InquiryStatus,
    default: InquiryStatus.NEW,
  })
  status: InquiryStatus;

  @Column({ name: 'agent_notes', type: 'text', nullable: true })
  agentNotes: string;

  @Column({ name: 'followed_up_at', type: 'timestamp', nullable: true })
  followedUpAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Property, (property) => property.inquiries)
  @JoinColumn({ name: 'property_id' })
  property: Property;

  // Methods
  markInProgress() {
    this.status = InquiryStatus.IN_PROGRESS;
  }

  markResponded() {
    this.status = InquiryStatus.RESPONDED;
    this.followedUpAt = new Date();
  }

  markClosed() {
    this.status = InquiryStatus.CLOSED;
  }

  isNew(): boolean {
    return this.status === InquiryStatus.NEW;
  }

  needsFollowUp(): boolean {
    return this.status === InquiryStatus.NEW || this.status === InquiryStatus.IN_PROGRESS;
  }
}
