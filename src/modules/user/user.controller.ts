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
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AssignRoleDto } from './dto/assign-role.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';

@Controller('v1/users')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @RequirePermission('user', 'create')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @RequirePermission('user', 'viewAny')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  @RequirePermission('user', 'view')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  @RequirePermission('user', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(':id')
  @RequirePermission('user', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }

  @Patch(':id/restore')
  @RequirePermission('user', 'restore')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  restore(@Param('id') id: string) {
    return this.userService.restore(+id);
  }

  @Delete(':id/force')
  @RequirePermission('user', 'forceDelete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  forceDelete(@Param('id') id: string) {
    return this.userService.forceDelete(+id);
  }

  @Patch(':id/assign-role')
  @RequirePermission('user', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  assignRole(@Param('id') id: string, @Body() assignRoleDto: AssignRoleDto) {
    return this.userService.assignRole(+id, assignRoleDto.roleId);
  }

  @Delete(':id/roles/:roleId')
  @RequirePermission('user', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  removeRole(@Param('id') id: string, @Param('roleId') roleId: string) {
    return this.userService.removeRole(+id, +roleId);
  }
}
