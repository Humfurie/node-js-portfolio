import { PartialType } from '@nestjs/mapped-types';
import { CreateRealEstateProjectDto } from './create-real-estate-project.dto';

export class UpdateRealEstateProjectDto extends PartialType(
  CreateRealEstateProjectDto,
) {}
