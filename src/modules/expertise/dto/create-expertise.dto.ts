import {
  IsString,
  IsEnum,
  IsBoolean,
  IsNumber,
  IsOptional,
} from 'class-validator';
import { ExpertiseCategory } from '../entities/expertise.entity';

export class CreateExpertiseDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsEnum(ExpertiseCategory)
  categorySlug: ExpertiseCategory;

  @IsOptional()
  @IsNumber()
  order?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
