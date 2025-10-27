import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsArray,
  Min,
  Max,
} from 'class-validator';

export class CreateExperienceDto {
  @IsNumber()
  userId: number;

  @IsString()
  position: string;

  @IsString()
  company: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  description?: string[];

  @IsNumber()
  @Min(1)
  @Max(12)
  startMonth: number;

  @IsNumber()
  @Min(1900)
  startYear: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(12)
  endMonth?: number;

  @IsOptional()
  @IsNumber()
  @Min(1900)
  endYear?: number;

  @IsOptional()
  @IsBoolean()
  isCurrentPosition?: boolean;

  @IsOptional()
  @IsNumber()
  displayOrder?: number;
}
