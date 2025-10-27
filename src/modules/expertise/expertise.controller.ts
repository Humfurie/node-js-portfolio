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
import { ExpertiseService } from './expertise.service';
import { CreateExpertiseDto } from './dto/create-expertise.dto';
import { UpdateExpertiseDto } from './dto/update-expertise.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';
import { ExpertiseCategory } from './entities/expertise.entity';

@Controller('v1/expertises')
export class ExpertiseController {
  constructor(private readonly expertiseService: ExpertiseService) {}

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('expertise', 'create')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  create(@Body() createExpertiseDto: CreateExpertiseDto) {
    return this.expertiseService.create(createExpertiseDto);
  }

  @Get()
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findAll(@Query('category') category?: ExpertiseCategory) {
    if (category) {
      return this.expertiseService.findByCategory(category);
    }
    return this.expertiseService.findActive();
  }

  @Get('categories')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  getCategories() {
    return this.expertiseService.getCategories();
  }

  @Get(':id')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.expertiseService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('expertise', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(
    @Param('id') id: string,
    @Body() updateExpertiseDto: UpdateExpertiseDto,
  ) {
    return this.expertiseService.update(+id, updateExpertiseDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('expertise', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.expertiseService.remove(+id);
  }

  @Post('reorder')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('expertise', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  reorder(@Body() body: { expertiseIds: number[] }) {
    return this.expertiseService.reorder(body.expertiseIds);
  }
}
