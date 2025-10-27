import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Property } from '../../property/entities/property.entity';
import { FinancingOption } from '../../financing/entities/financing-option.entity';

@Entity('property_pricing')
export class PropertyPricing {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'property_id', unique: true })
  propertyId: number;

  @Column({
    name: 'reservation_fee',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  reservationFee: number;

  @Column({
    name: 'total_contract_price',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  totalContractPrice: number;

  @Column({
    name: 'net_selling_price',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  netSellingPrice: number;

  @Column({ length: 10, default: 'PHP' })
  currency: string;

  @Column({
    name: 'downpayment_percentage',
    type: 'decimal',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  downpaymentPercentage: number;

  @Column({
    name: 'downpayment_amount',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  downpaymentAmount: number;

  @Column({ name: 'equity_terms_months', type: 'int', nullable: true })
  equityTermsMonths: number;

  @Column({
    name: 'monthly_equity',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  monthlyEquity: number;

  @Column({
    name: 'balloon_payment',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  balloonPayment: number;

  @Column({ name: 'balloon_payment_month', type: 'int', nullable: true })
  balloonPaymentMonth: number;

  @Column({
    name: 'bank_financing_amount',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  bankFinancingAmount: number;

  @Column({
    name: 'bank_financing_percentage',
    type: 'decimal',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  bankFinancingPercentage: number;

  @Column({ name: 'miscellaneous_fees_included', default: false })
  miscellaneousFeesIncluded: boolean;

  @Column({
    name: 'transfer_fee_percentage',
    type: 'decimal',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  transferFeePercentage: number;

  @Column({
    name: 'move_in_fee_percentage',
    type: 'decimal',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  moveInFeePercentage: number;

  @Column({
    name: 'association_dues_monthly',
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  associationDuesMonthly: number;

  @Column({
    name: 'parking_slot_price',
    type: 'decimal',
    precision: 15,
    scale: 2,
    nullable: true,
  })
  parkingSlotPrice: number;

  @Column({ name: 'payment_scheme_name', length: 255, nullable: true })
  paymentSchemeName: string;

  @Column({ name: 'payment_notes', type: 'text', nullable: true })
  paymentNotes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  // Relationships
  @OneToOne(() => Property, (property) => property.pricing)
  @JoinColumn({ name: 'property_id' })
  property: Property;

  @OneToMany(() => FinancingOption, (financing) => financing.propertyPricing)
  financingOptions: FinancingOption[];
}
