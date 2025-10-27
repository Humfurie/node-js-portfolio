import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { PropertyService } from './property.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';
import { PropertyType, ListingStatus } from './entities/property.entity';

@Controller('v1/properties')
export class PropertyController {
  constructor(private readonly propertyService: PropertyService) {}

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('property', 'create')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  create(@Body() createPropertyDto: CreatePropertyDto) {
    return this.propertyService.create(createPropertyDto);
  }

  @Get()
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findAll(
    @Query('type') type?: PropertyType,
    @Query('status') status?: ListingStatus,
    @Query('featured') featured?: string,
    @Query('bedrooms') bedrooms?: string,
    @Query('bathrooms') bathrooms?: string,
    @Query('minArea') minArea?: string,
    @Query('maxArea') maxArea?: string,
    @Query('projectId') projectId?: string,
  ) {
    return this.propertyService.findAll({
      type,
      status,
      featured: featured === 'true',
      bedrooms: bedrooms ? +bedrooms : undefined,
      bathrooms: bathrooms ? +bathrooms : undefined,
      minArea: minArea ? +minArea : undefined,
      maxArea: maxArea ? +maxArea : undefined,
      projectId: projectId ? +projectId : undefined,
    });
  }

  @Get('available')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findAvailable() {
    return this.propertyService.findAvailable();
  }

  @Get('featured')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findFeatured() {
    return this.propertyService.findFeatured();
  }

  @Get(':id')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.propertyService.findOne(+id);
  }

  @Get('slug/:slug')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findBySlug(@Param('slug') slug: string) {
    return this.propertyService.findBySlug(slug);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('property', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(
    @Param('id') id: string,
    @Body() updatePropertyDto: UpdatePropertyDto,
  ) {
    return this.propertyService.update(+id, updatePropertyDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('property', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.propertyService.remove(+id);
  }

  @Patch(':id/restore')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('property', 'restore')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  restore(@Param('id') id: string) {
    return this.propertyService.restore(+id);
  }

  @Delete(':id/force')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('property', 'forceDelete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  forceDelete(@Param('id') id: string) {
    return this.propertyService.forceDelete(+id);
  }
}
