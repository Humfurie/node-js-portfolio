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
import { RealEstateProjectService } from './real-estate-project.service';
import { CreateRealEstateProjectDto } from './dto/create-real-estate-project.dto';
import { UpdateRealEstateProjectDto } from './dto/update-real-estate-project.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';
import {
  ProjectType,
  ProjectStatus,
} from './entities/real-estate-project.entity';

@Controller('v1/projects')
export class RealEstateProjectController {
  constructor(
    private readonly projectService: RealEstateProjectService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('project', 'create')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  create(@Body() createProjectDto: CreateRealEstateProjectDto) {
    return this.projectService.create(createProjectDto);
  }

  @Get()
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findAll(
    @Query('type') type?: ProjectType,
    @Query('status') status?: ProjectStatus,
    @Query('featured') featured?: string,
    @Query('city') city?: string,
  ) {
    return this.projectService.findAll({
      type,
      status,
      featured: featured === 'true',
      city,
    });
  }

  @Get('featured')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findFeatured() {
    return this.projectService.findFeatured();
  }

  @Get(':id')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.projectService.findOne(+id);
  }

  @Get('slug/:slug')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findBySlug(@Param('slug') slug: string) {
    return this.projectService.findBySlug(slug);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('project', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(
    @Param('id') id: string,
    @Body() updateProjectDto: UpdateRealEstateProjectDto,
  ) {
    return this.projectService.update(+id, updateProjectDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('project', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.projectService.remove(+id);
  }
}
