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
import { ExperienceService } from './experience.service';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';

@Controller('v1/experiences')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('experience', 'create')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  create(@Body() createExperienceDto: CreateExperienceDto) {
    return this.experienceService.create(createExperienceDto);
  }

  @Get()
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findAll(@Query('userId') userId?: string) {
    if (userId) {
      return this.experienceService.findByUser(+userId);
    }
    return this.experienceService.findAll();
  }

  @Get('current')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findCurrent() {
    return this.experienceService.findCurrent();
  }

  @Get(':id')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.experienceService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('experience', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(
    @Param('id') id: string,
    @Body() updateExperienceDto: UpdateExperienceDto,
  ) {
    return this.experienceService.update(+id, updateExperienceDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('experience', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.experienceService.remove(+id);
  }

  @Patch(':id/restore')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('experience', 'restore')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  restore(@Param('id') id: string) {
    return this.experienceService.restore(+id);
  }

  @Post('reorder')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('experience', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  reorder(@Body() body: { experienceIds: number[] }) {
    return this.experienceService.reorder(body.experienceIds);
  }
}
