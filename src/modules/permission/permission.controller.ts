import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { PermissionService } from './permission.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';

@Controller('v1/permissions')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Post()
  @RequirePermission('permission', 'create')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  create(@Body() createPermissionDto: CreatePermissionDto) {
    return this.permissionService.create(createPermissionDto);
  }

  @Get()
  @RequirePermission('permission', 'viewAny')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findAll() {
    return this.permissionService.findAll();
  }

  @Get(':id')
  @RequirePermission('permission', 'view')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.permissionService.findOne(+id);
  }

  @Get('resource/:resource')
  @RequirePermission('permission', 'view')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findByResource(@Param('resource') resource: string) {
    return this.permissionService.findByResource(resource);
  }

  @Patch(':id')
  @RequirePermission('permission', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(
    @Param('id') id: string,
    @Body() updatePermissionDto: UpdatePermissionDto,
  ) {
    return this.permissionService.update(+id, updatePermissionDto);
  }

  @Delete(':id')
  @RequirePermission('permission', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.permissionService.remove(+id);
  }

  @Patch(':id/restore')
  @RequirePermission('permission', 'restore')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  restore(@Param('id') id: string) {
    return this.permissionService.restore(+id);
  }

  @Delete(':id/force')
  @RequirePermission('permission', 'forceDelete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  forceDelete(@Param('id') id: string) {
    return this.permissionService.forceDelete(+id);
  }
}
