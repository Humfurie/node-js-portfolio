import { IsString, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { InquiryType, InquiryStatus } from '../entities/inquiry.entity';

export class CreateInquiryDto {
  @IsNumber()
  propertyId: number;

  @IsString()
  customerName: string;

  @IsString()
  customerEmail: string;

  @IsOptional()
  @IsString()
  customerPhone?: string;

  @IsOptional()
  @IsEnum(InquiryType)
  inquiryType?: InquiryType;

  @IsString()
  message: string;

  @IsOptional()
  @IsString()
  preferredContactTime?: string;

  @IsOptional()
  @IsEnum(InquiryStatus)
  status?: InquiryStatus;

  @IsOptional()
  @IsString()
  agentNotes?: string;
}
