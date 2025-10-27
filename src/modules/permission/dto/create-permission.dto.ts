import { IsString, IsArray } from 'class-validator';

export class CreatePermissionDto {
  @IsString()
  resource: string;

  @IsArray()
  @IsString({ each: true })
  actions: string[];
}
