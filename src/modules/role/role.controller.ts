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
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';

@Controller('v1/roles')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  @RequirePermission('role', 'create')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  create(@Body() createRoleDto: CreateRoleDto) {
    return this.roleService.create(createRoleDto);
  }

  @Get()
  @RequirePermission('role', 'viewAny')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findAll() {
    return this.roleService.findAll();
  }

  @Get(':id')
  @RequirePermission('role', 'view')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.roleService.findOne(+id);
  }

  @Get('slug/:slug')
  @RequirePermission('role', 'view')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findBySlug(@Param('slug') slug: string) {
    return this.roleService.findBySlug(slug);
  }

  @Patch(':id')
  @RequirePermission('role', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto) {
    return this.roleService.update(+id, updateRoleDto);
  }

  @Delete(':id')
  @RequirePermission('role', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.roleService.remove(+id);
  }

  @Patch(':id/restore')
  @RequirePermission('role', 'restore')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  restore(@Param('id') id: string) {
    return this.roleService.restore(+id);
  }

  @Delete(':id/force')
  @RequirePermission('role', 'forceDelete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  forceDelete(@Param('id') id: string) {
    return this.roleService.forceDelete(+id);
  }
}
