import {
  IsString,
  IsEnum,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsArray,
} from 'class-validator';
import {
  PropertyType,
  ListingStatus,
  Orientation,
} from '../entities/property.entity';

export class CreatePropertyDto {
  @IsOptional()
  @IsNumber()
  projectId?: number;

  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  unitNumber?: string;

  @IsOptional()
  @IsNumber()
  floorLevel?: number;

  @IsOptional()
  @IsString()
  buildingPhase?: string;

  @IsEnum(PropertyType)
  propertyType: PropertyType;

  @IsNumber()
  floorArea: number;

  @IsOptional()
  @IsString()
  floorAreaUnit?: string;

  @IsOptional()
  @IsNumber()
  balconyArea?: number;

  @IsOptional()
  @IsNumber()
  bedrooms?: number;

  @IsOptional()
  @IsNumber()
  bathrooms?: number;

  @IsOptional()
  @IsNumber()
  parkingSpaces?: number;

  @IsOptional()
  @IsEnum(Orientation)
  orientation?: Orientation;

  @IsOptional()
  @IsString()
  viewType?: string;

  @IsOptional()
  @IsEnum(ListingStatus)
  listingStatus?: ListingStatus;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  features?: string[];

  @IsOptional()
  @IsString()
  floorPlanUrl?: string;

  @IsOptional()
  @IsBoolean()
  featured?: boolean;
}
