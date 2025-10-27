import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { PropertyPricing } from '../../pricing/entities/property-pricing.entity';

@Entity('financing_options')
export class FinancingOption {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'property_pricing_id' })
  propertyPricingId: number;

  @Column({ name: 'bank_name', length: 255 })
  bankName: string;

  @Column({
    name: 'loan_to_value_ratio',
    type: 'decimal',
    precision: 5,
    scale: 2,
  })
  loanToValueRatio: number;

  @Column({ name: 'interest_rate', type: 'decimal', precision: 5, scale: 2 })
  interestRate: number;

  @Column({ name: 'loan_term_years', type: 'int' })
  loanTermYears: number;

  @Column({
    name: 'monthly_amortization',
    type: 'decimal',
    precision: 15,
    scale: 2,
  })
  monthlyAmortization: number;

  @Column({
    name: 'processing_fee',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  processingFee: number;

  @Column({ type: 'simple-array', nullable: true })
  requirements: string[];

  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => PropertyPricing, (pricing) => pricing.financingOptions)
  @JoinColumn({ name: 'property_pricing_id' })
  propertyPricing: PropertyPricing;
}
